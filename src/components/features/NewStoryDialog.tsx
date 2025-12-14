import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { ArrowLeft, Loader2 } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

interface NewStoryDialogProps {
  onBack: () => void;
  onCreate: (title: string, genre: string, description: string) => Promise<void>;
}

const genres = [
  'Fantasy',
  'Science Fiction',
  'Mystery',
  'Horror',
  'Romance',
  'Thriller',
  'Adventure',
  'Historical',
  'Contemporary',
  'Dystopian',
];

export default function NewStoryDialog({ onBack, onCreate }: NewStoryDialogProps) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Fantasy');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onCreate(title, genre, description);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <ParticleBackground />

      <div className="w-full max-w-2xl relative z-10">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="glass-strong rounded-2xl p-8">
          <h1 className="text-3xl font-bold mb-2 text-center">Create New Story</h1>
          <p className="text-muted-foreground text-center mb-8">
            Set the stage for your interactive adventure
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Story Title</Label>
              <Input
                id="title"
                type="text"
                placeholder="The Chronicles of..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="bg-muted/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="genre">Genre</Label>
              <select
                id="genre"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-muted/50 text-foreground"
                required
              >
                {genres.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">
                Description (Optional)
              </Label>
              <Textarea
                id="description"
                placeholder="A brief description of your story idea, setting, or main character..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-muted/50 min-h-[120px]"
              />
              <p className="text-xs text-muted-foreground">
                This helps the AI understand the tone and direction of your story
              </p>
            </div>

            <Button type="submit" disabled={isLoading} className="w-full btn-primary">
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating story...
                </>
              ) : (
                'Start Writing'
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
