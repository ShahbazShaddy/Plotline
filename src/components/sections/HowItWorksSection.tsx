import { Sparkles, Zap, Hand, Share2 } from 'lucide-react';

const steps = [
  {
    icon: Sparkles,
    title: 'Start Your Story',
    description: 'Tell us your vision: "A cyberpunk mystery" or "A fantasy romance"',
  },
  {
    icon: Zap,
    title: 'AI Generates & Presents Choices',
    description: 'Get opening scenes and 3-4 narrative paths at key moments',
  },
  {
    icon: Hand,
    title: 'You Decide the Direction',
    description: 'Pick a path, write your own, or let AI surprise you',
  },
  {
    icon: Share2,
    title: 'Save, Share, or Publish',
    description: 'Export as ebook, script, or comic outline',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-padding bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          From Idea to Epic in{' '}
          <span className="text-gradient">Four Steps</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 hover:scale-105 group"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                
                <div className="text-sm font-bold text-primary mb-2">
                  Step {index + 1}
                </div>
                
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
