import { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ArrowLeft, Send, Loader2, Sparkles } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { storyService } from '../../lib/storyService';
import type { Message, Story, StoryChapter } from '../../types';
import { Spinner } from '../ui/spinner';
import NewStoryDialog from './NewStoryDialog';

interface StoryChatProps {
  storyId?: string;
  userId: string;
  onBack: () => void;
}

export default function StoryChat({ storyId, userId, onBack }: StoryChatProps) {
  const [story, setStory] = useState<Story | null>(null);
  const [chapters, setChapters] = useState<StoryChapter[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [showNewStoryDialog, setShowNewStoryDialog] = useState(!storyId);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (storyId) {
      loadStory();
    } else {
      setIsInitializing(false);
    }
  }, [storyId]);

  const loadStory = async () => {
    if (!storyId) return;

    try {
      setIsInitializing(true);
      const [storyData, chaptersData] = await Promise.all([
        storyService.getStory(storyId),
        storyService.getChapters(storyId),
      ]);

      setStory(storyData);
      setChapters(chaptersData);

      // Convert chapters to messages
      const msgs: Message[] = [];
      chaptersData.forEach((chapter) => {
        // Add assistant message (AI generated content)
        msgs.push({
          role: 'assistant',
          content: chapter.content,
          choices: chapter.choices || undefined,
        });

        // If there was a selected choice, add it as user message
        if (
          chapter.selected_choice_index !== null &&
          chapter.choices &&
          chapter.choices[chapter.selected_choice_index]
        ) {
          msgs.push({
            role: 'user',
            content: chapter.choices[chapter.selected_choice_index],
          });
        }
      });

      setMessages(msgs);
    } catch (error: any) {
      console.error('Error loading story:', error);
      toast({
        title: 'Error',
        description: 'Failed to load story.',
        variant: 'destructive',
      });
    } finally {
      setIsInitializing(false);
    }
  };

  const handleCreateStory = async (title: string, genre: string, description: string) => {
    try {
      const newStory = await storyService.createStory(userId, title, genre, description);
      setStory(newStory);
      setShowNewStoryDialog(false);

      // Initial AI greeting
      const greeting = `Welcome to "${title}"! ${description ? description + ' ' : ''}Let's begin your ${genre} adventure. What would you like to happen first? You can describe a scene, introduce a character, or set the mood.`;
      
      setMessages([
        {
          role: 'assistant',
          content: greeting,
        },
      ]);

      // Save the greeting as first chapter
      await storyService.addChapter(newStory.id, greeting);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to create story.',
        variant: 'destructive',
      });
    }
  };

  const generateAIResponse = async (userMessage: string) => {
    if (!story) return;

    setIsLoading(true);

    try {
      const conversationHistory = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      conversationHistory.push({
        role: 'user',
        content: userMessage,
      });

      const result = await storyService.generateStoryContent(
        conversationHistory,
        story.genre
      );

      const aiMessage: Message = {
        role: 'assistant',
        content: result.content,
        choices: result.choices || undefined,
      };

      setMessages((prev) => [...prev, aiMessage]);

      // Save chapter to database
      const lastUserMsg = messages[messages.length - 1];
      const selectedChoiceIndex =
        lastUserMsg?.role === 'assistant' && lastUserMsg.choices
          ? lastUserMsg.choices.indexOf(userMessage)
          : undefined;

      await storyService.addChapter(
        story.id,
        result.content,
        result.choices || undefined,
        selectedChoiceIndex !== undefined && selectedChoiceIndex >= 0
          ? selectedChoiceIndex
          : undefined
      );
    } catch (error: any) {
      console.error('Error generating AI response:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate story. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading || !story) return;

    const userMessage = input.trim();
    setInput('');

    setMessages((prev) => [
      ...prev,
      {
        role: 'user',
        content: userMessage,
      },
    ]);

    await generateAIResponse(userMessage);
  };

  const handleChoice = async (choice: string) => {
    if (isLoading || !story) return;

    setMessages((prev) => [
      ...prev,
      {
        role: 'user',
        content: choice,
      },
    ]);

    await generateAIResponse(choice);
  };

  if (showNewStoryDialog) {
    return (
      <NewStoryDialog
        onBack={onBack}
        onCreate={handleCreateStory}
      />
    );
  }

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="glass border-b border-white/10 px-4 md:px-8 py-4">
        <div className="container-custom flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-bold">{story?.title || 'New Story'}</h1>
            <p className="text-sm text-muted-foreground">
              {story?.genre} • {story?.word_count || 0} words • {messages.filter((m) => m.role === 'user').length}{' '}
              interactions
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-8">
        <div className="container-custom max-w-4xl space-y-6">
          {messages.map((message, index) => (
            <div key={index}>
              <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] rounded-2xl p-6 ${
                    message.role === 'user' ? 'bg-primary text-primary-foreground' : 'glass-strong'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-4 h-4 text-primary" />
                      <span className="text-xs font-semibold text-primary">Plotline AI</span>
                    </div>
                  )}
                  <p className="leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>

              {/* Choices */}
              {message.choices && message.choices.length > 0 && index === messages.length - 1 && (
                <div className="mt-4 space-y-2 max-w-[80%]">
                  <p className="text-sm text-muted-foreground mb-2">What happens next?</p>
                  <div className="grid gap-2">
                    {message.choices.map((choice, choiceIndex) => (
                      <Button
                        key={choiceIndex}
                        variant="outline"
                        className="glass hover:glass-strong h-auto py-4 px-6 text-left justify-start hover:border-primary transition-all"
                        onClick={() => handleChoice(choice)}
                        disabled={isLoading}
                      >
                        <span className="text-primary font-bold mr-3">{choiceIndex + 1}.</span>
                        <span className="text-foreground">{choice}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="glass-strong rounded-2xl p-6 flex items-center gap-3">
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                <span className="text-muted-foreground">AI is crafting your story...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="glass border-t border-white/10 px-4 md:px-8 py-6">
        <div className="container-custom max-w-4xl">
          <div className="flex gap-4">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="Type your story direction or let AI guide you..."
              className="flex-1 bg-muted/50 h-12"
              disabled={isLoading}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="btn-primary h-12 px-6"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
