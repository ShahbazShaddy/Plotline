import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Loader2 } from 'lucide-react';

export default function InteractiveDemoSection() {
  const [prompt, setPrompt] = useState('');
  const [story, setStory] = useState('');
  const [choices, setChoices] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = () => {
    setIsLoading(true);
    
    // Simulate AI generation
    setTimeout(() => {
      setStory(
        'The ancient library was silent except for the whisper of turning pages. You discovered a book bound in midnight leather, its title written in glowing runes: "The Forgotten Chronicles." As your fingers traced the symbols, the book burst open, releasing a swirl of stardust...'
      );
      setChoices([
        'Read the first page aloud',
        'Close the book immediately',
        'Search for more information about the runes',
        'Take the book to the librarian',
      ]);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <section className="section-padding">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          See Plotline in <span className="text-gradient">Action</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Try our interactive demo and experience the magic of AI-powered storytelling
        </p>

        <div className="max-w-4xl mx-auto glass-strong rounded-2xl p-8">
          {/* Input Section */}
          <div className="mb-8">
            <label className="block text-sm font-semibold mb-2">
              What story do you want to create?
            </label>
            <div className="flex gap-4">
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A magical library adventure"
                className="flex-1 bg-muted/50"
              />
              <Button 
                onClick={handleGenerate}
                disabled={!prompt || isLoading}
                className="btn-primary"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate'
                )}
              </Button>
            </div>
          </div>

          {/* Story Output */}
          {story && (
            <div className="space-y-6 animate-fadeIn">
              <div className="glass rounded-xl p-6 border border-white/10">
                <p className="text-foreground/90 leading-relaxed">{story}</p>
              </div>

              {/* Choices */}
              {choices.length > 0 && (
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-muted-foreground">
                    What happens next?
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {choices.map((choice, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="glass hover:glass-strong h-auto py-4 px-6 text-left justify-start hover:border-primary transition-all"
                      >
                        <span className="text-primary font-bold mr-3">{index + 1}.</span>
                        {choice}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {!story && !isLoading && (
            <div className="text-center py-12 text-muted-foreground">
              <p>Enter a story idea and click Generate to see the magic happen!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
