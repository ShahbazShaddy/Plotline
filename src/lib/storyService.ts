import { supabase } from './supabase';
import type { Story, StoryChapter } from '../types';

export class StoryService {
  async createStory(
    userId: string,
    title: string,
    genre: string,
    description?: string
  ): Promise<Story> {
    const { data, error } = await supabase
      .from('stories')
      .insert({
        user_id: userId,
        title,
        genre,
        description,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getStories(userId: string): Promise<Story[]> {
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  async getStory(storyId: string): Promise<Story> {
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .eq('id', storyId)
      .single();

    if (error) throw error;
    return data;
  }

  async updateStory(
    storyId: string,
    updates: Partial<Story>
  ): Promise<Story> {
    const { data, error } = await supabase
      .from('stories')
      .update(updates)
      .eq('id', storyId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async deleteStory(storyId: string): Promise<void> {
    const { error } = await supabase
      .from('stories')
      .delete()
      .eq('id', storyId);

    if (error) throw error;
  }

  async getChapters(storyId: string): Promise<StoryChapter[]> {
    const { data, error } = await supabase
      .from('story_chapters')
      .select('*')
      .eq('story_id', storyId)
      .order('chapter_number', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  async addChapter(
    storyId: string,
    content: string,
    choices?: string[],
    selectedChoiceIndex?: number
  ): Promise<StoryChapter> {
    // Get the next chapter number
    const { data: chapters } = await supabase
      .from('story_chapters')
      .select('chapter_number')
      .eq('story_id', storyId)
      .order('chapter_number', { ascending: false })
      .limit(1);

    const nextChapterNumber = chapters && chapters.length > 0 
      ? chapters[0].chapter_number + 1 
      : 1;

    const { data, error } = await supabase
      .from('story_chapters')
      .insert({
        story_id: storyId,
        chapter_number: nextChapterNumber,
        content,
        choices: choices || null,
        selected_choice_index: selectedChoiceIndex || null,
      })
      .select()
      .single();

    if (error) throw error;

    // Update word count
    await this.updateWordCount(storyId);

    return data;
  }

  async updateWordCount(storyId: string): Promise<void> {
    const { data: chapters } = await supabase
      .from('story_chapters')
      .select('content')
      .eq('story_id', storyId);

    if (chapters) {
      const totalWords = chapters.reduce((sum, chapter) => {
        return sum + chapter.content.split(/\s+/).length;
      }, 0);

      await supabase
        .from('stories')
        .update({ word_count: totalWords })
        .eq('id', storyId);
    }
  }

  async generateStoryContent(
    messages: { role: string; content: string }[],
    genre?: string,
    style?: string
  ): Promise<{ content: string; choices: string[] | null }> {
    const groqApiKey = import.meta.env.VITE_GROQ_API_KEY;
    if (!groqApiKey) {
      throw new Error('Groq API key not configured');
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

    try {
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
        throw new Error(`Groq API error: ${response.statusText}`);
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

      return {
        content,
        choices: choices.length > 0 ? choices : null,
      };
    } catch (error: any) {
      console.error('Error generating story:', error);
      throw new Error(error.message || 'Failed to generate story content');
    }
  }
}

export const storyService = new StoryService();
