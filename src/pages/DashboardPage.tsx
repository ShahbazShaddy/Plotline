import { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Plus, BookOpen, Trash2, Eye, Calendar } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { storyService } from '../lib/storyService';
import { useNavigate } from 'react-router-dom';
import { Spinner } from '../components/ui/spinner';
import StoryChat from '../components/features/StoryChat';
import type { Story } from '../types';
import { useToast } from '../hooks/use-toast';
import ParticleBackground from '../components/features/ParticleBackground';
import Header from '../components/layout/Header';

export default function DashboardPage() {
  const { user, subscription } = useAuth();
  const [stories, setStories] = useState<Story[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [showNewStory, setShowNewStory] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    loadStories();
  }, [user]);

  const loadStories = async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      const data = await storyService.getStories(user.id);
      setStories(data);
    } catch (error: any) {
      console.error('Error loading stories:', error);
      toast({
        title: 'Error',
        description: 'Failed to load stories.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewStory = () => {
    const freeTier = subscription?.tier === 'free' || !subscription?.subscribed;
    if (freeTier && stories.length >= 3) {
      toast({
        title: 'Upgrade Required',
        description: 'Free accounts are limited to 3 stories. Upgrade to Pro for unlimited stories!',
        variant: 'destructive',
      });
      navigate('/pricing');
      return;
    }
    setShowNewStory(true);
  };

  const handleDeleteStory = async (storyId: string) => {
    if (!confirm('Are you sure you want to delete this story? This action cannot be undone.')) {
      return;
    }

    try {
      await storyService.deleteStory(storyId);
      toast({
        title: 'Story Deleted',
        description: 'Your story has been deleted successfully.',
      });
      loadStories();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to delete story.',
        variant: 'destructive',
      });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric' 
    });
  };

  if (showNewStory) {
    return (
      <StoryChat
        onBack={() => {
          setShowNewStory(false);
          loadStories();
        }}
        userId={user!.id}
      />
    );
  }

  if (selectedStory) {
    return (
      <StoryChat
        storyId={selectedStory.id}
        onBack={() => {
          setSelectedStory(null);
          loadStories();
        }}
        userId={user!.id}
      />
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />
      <Header />

      <main className="relative z-10 pt-32 pb-20 px-4 md:px-8">
        <div className="container-custom max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome back, <span className="text-gradient">{user?.username}</span>
              </h1>
              <p className="text-muted-foreground">
                {subscription?.tier === 'free' || !subscription?.subscribed
                  ? `Free Plan - ${stories.length}/3 stories used`
                  : `${subscription?.tier} Plan - Unlimited stories`}
              </p>
            </div>
            <Button onClick={handleNewStory} className="btn-primary mt-4 md:mt-0">
              <Plus className="w-5 h-5 mr-2" />
              New Story
            </Button>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="flex justify-center py-20">
              <Spinner />
            </div>
          )}

          {/* Empty State */}
          {!isLoading && stories.length === 0 && (
            <div className="glass-strong rounded-2xl p-12 text-center">
              <BookOpen className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-3">No Stories Yet</h2>
              <p className="text-muted-foreground mb-6">
                Start your creative journey by creating your first interactive story
              </p>
              <Button onClick={handleNewStory} className="btn-primary">
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Story
              </Button>
            </div>
          )}

          {/* Stories Grid */}
          {!isLoading && stories.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stories.map((story) => (
                <div
                  key={story.id}
                  className="glass-strong rounded-2xl p-6 hover:scale-105 transition-all duration-300 group"
                >
                  {/* Cover Image */}
                  <div className="w-full h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl mb-4 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-primary/50" />
                  </div>

                  {/* Info */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-2 line-clamp-1">{story.title}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                        {story.genre}
                      </span>
                      {story.is_completed && (
                        <span className="text-xs px-2 py-1 rounded-full bg-accent/20 text-accent">
                          Completed
                        </span>
                      )}
                    </div>
                    {story.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {story.description}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{story.word_count} words</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(story.updated_at)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => setSelectedStory(story)}
                      className="flex-1 btn-secondary group-hover:btn-primary transition-all"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Continue
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteStory(story.id)}
                      className="hover:bg-destructive/20 hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Upgrade Banner */}
          {(subscription?.tier === 'free' || !subscription?.subscribed) && stories.length > 0 && (
            <div className="glass-strong rounded-2xl p-8 mt-12 text-center border-2 border-primary/20">
              <h3 className="text-2xl font-bold mb-3">
                Unlock Unlimited Storytelling
              </h3>
              <p className="text-muted-foreground mb-6">
                Upgrade to Pro for unlimited stories, advanced features, and export capabilities
              </p>
              <Button onClick={() => navigate('/pricing')} className="btn-primary">
                View Pricing Plans
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
