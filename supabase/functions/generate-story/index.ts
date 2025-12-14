import { corsHeaders } from '../_shared/cors.ts';

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, genre, style } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: 'Messages array is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get Groq API key from environment
    const groqApiKey = Deno.env.get('GROQ_API_KEY');
    if (!groqApiKey) {
      throw new Error('GROQ_API_KEY environment variable not configured');
    }

    // Prepare system message based on genre and style
    const systemMessage = {
      role: 'system',
      content: `You are a creative writing assistant for an interactive storytelling platform called Plotline. You help users create engaging, immersive stories${
        genre ? ` in the ${genre} genre` : ''
      }${
        style ? ` with a ${style} style` : ''
      }. 

When the story reaches a decision point, offer 3-4 narrative choices for what could happen next. Format choices as a numbered list at the end of your response.

Keep responses between 150-300 words for good pacing. Be creative, engaging, and maintain consistency with the story so far.`,
    };

    // Call Groq API
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [systemMessage, ...messages],
        temperature: 0.8,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Groq API Error:', errorData);
      throw new Error(`Groq: ${response.statusText}`);
    }

    const data = await response.json();
    const aiMessage = data.choices[0].message.content;

    // Parse choices from the response
    const choicePattern = /\n\d+\.\s+(.+)/g;
    const choices = [];
    let match;
    while ((match = choicePattern.exec(aiMessage)) !== null) {
      choices.push(match[1]);
    }

    const content = choices.length > 0 
      ? aiMessage.replace(/\n\d+\.\s+.+/g, '').trim()
      : aiMessage;

    return new Response(
      JSON.stringify({
        content,
        choices: choices.length > 0 ? choices : null,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in generate-story function:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
