import { BookOpen, Feather, Users, Zap, Brain, Download } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Genre Mastery',
    description: 'Fantasy, Sci-Fi, Horror, Romance, Mystery & more',
  },
  {
    icon: Feather,
    title: 'Style Mimicry',
    description: 'AI adapts to your voice—minimalist, poetic, or gritty',
  },
  {
    icon: Users,
    title: 'Collaborative Mode',
    description: 'Co-write with friends, AI mediates',
  },
  {
    icon: Zap,
    title: 'Plot Twists on Demand',
    description: 'Hit a button for unexpected narrative turns',
  },
  {
    icon: Brain,
    title: 'Memory & Consistency',
    description: 'AI remembers characters, plots, and tone',
  },
  {
    icon: Download,
    title: 'Story Export',
    description: 'Finish as ebook, script, or comic outline',
  },
];

export default function FeaturesGridSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-secondary/10 to-background">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Everything You Need to{' '}
          <span className="text-gradient">Craft Your Story</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Powerful features designed to unleash your creativity
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 hover:scale-105 group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
