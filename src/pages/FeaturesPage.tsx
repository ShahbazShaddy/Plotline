import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ParticleBackground from '../components/features/ParticleBackground';
import { BookOpen, Feather, Users, Zap, Brain, Download, Palette, Globe, Lock } from 'lucide-react';

const allFeatures = [
  {
    icon: BookOpen,
    title: 'Genre Mastery',
    description: 'From epic fantasy to hard sci-fi, noir mystery to contemporary romance—our AI understands the conventions and tropes of every major genre.',
    details: [
      'Pre-trained on thousands of published works',
      'Genre-specific narrative structures',
      'Authentic voice and tone matching',
      'Cross-genre blending capabilities',
    ],
  },
  {
    icon: Feather,
    title: 'Style Mimicry',
    description: 'Whether you write in Hemingway\'s sparse prose or Tolkien\'s elaborate descriptions, our AI adapts to match your unique voice.',
    details: [
      'Learns from your writing samples',
      'Maintains consistent tone throughout',
      'Adjustable complexity and pacing',
      'Multiple style presets available',
    ],
  },
  {
    icon: Users,
    title: 'Collaborative Mode',
    description: 'Write with friends, writing groups, or co-authors. The AI mediates different styles and keeps your collaborative stories coherent.',
    details: [
      'Real-time co-writing',
      'Version control and tracking',
      'Individual writing statistics',
      'Conflict resolution assistance',
    ],
  },
  {
    icon: Zap,
    title: 'Plot Twists on Demand',
    description: 'Stuck in a narrative rut? Hit the twist button for unexpected but narratively consistent plot developments.',
    details: [
      'Context-aware suggestions',
      'Multiple twist options to choose from',
      'Foreshadowing integration',
      'Character arc considerations',
    ],
  },
  {
    icon: Brain,
    title: 'Memory & Consistency',
    description: 'Never worry about continuity errors. Our AI remembers every character detail, plot point, and world-building element.',
    details: [
      'Automatic character tracking',
      'Timeline management',
      'World-building database',
      'Consistency checking',
    ],
  },
  {
    icon: Download,
    title: 'Story Export',
    description: 'Export your completed work in any format you need—ebook, screenplay, comic outline, or plain text.',
    details: [
      'EPUB and PDF formats',
      'Screenplay formatting (Final Draft compatible)',
      'Comic book panel descriptions',
      'Publishing-ready formatting',
    ],
  },
  {
    icon: Palette,
    title: 'Visual Story Board',
    description: 'See your story structure at a glance with our visual branching diagram showing all possible narrative paths.',
    details: [
      'Interactive story map',
      'Branch management',
      'Dead-end detection',
      'Path optimization suggestions',
    ],
  },
  {
    icon: Globe,
    title: 'Multi-Language Support',
    description: 'Write stories in multiple languages or translate your work with AI assistance that preserves tone and style.',
    details: [
      'Support for 50+ languages',
      'Cultural context awareness',
      'Idiom and metaphor translation',
      'Bilingual story creation',
    ],
  },
  {
    icon: Lock,
    title: 'Privacy & Security',
    description: 'Your stories are yours alone. We use industry-standard encryption and never train our models on your private work.',
    details: [
      'End-to-end encryption',
      'Private story vaults',
      'No AI training on your content',
      'GDPR compliant',
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />
      <Header />
      
      <main className="relative z-10 pt-32 pb-20">
        <div className="container-custom px-4 md:px-8">
          {/* Hero */}
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Powerful Features for{' '}
              <span className="text-gradient">Every Story</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to bring your creative vision to life, from initial concept to published masterpiece
            </p>
          </div>

          {/* Features Grid */}
          <div className="space-y-16">
            {allFeatures.map((feature, index) => {
              const Icon = feature.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={index}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                >
                  <div className="flex-1">
                    <div className="glass-strong rounded-2xl p-12">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      
                      <h2 className="text-3xl font-bold mb-4">{feature.title}</h2>
                      <p className="text-lg text-muted-foreground mb-6">
                        {feature.description}
                      </p>
                      
                      <ul className="space-y-3">
                        {feature.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                            <span className="text-foreground/80">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="glass rounded-2xl p-12 aspect-square flex items-center justify-center">
                      <Icon className="w-48 h-48 text-primary/20" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
