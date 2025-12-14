import { PenTool, Gamepad2, GraduationCap, Sparkles } from 'lucide-react';

const personas = [
  {
    icon: PenTool,
    title: 'Writers',
    description: 'Break through writer\'s block with AI collaboration',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Gamepad2,
    title: 'Gamers & Role-Players',
    description: 'Generate D&D campaigns and interactive adventures',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: GraduationCap,
    title: 'Educators',
    description: 'Engage students with creative writing exercises',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Sparkles,
    title: 'Creative Explorers',
    description: 'Experience stories that adapt to your imagination',
    gradient: 'from-green-500 to-teal-500',
  },
];

export default function WhoItsForSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Perfect For Every{' '}
          <span className="text-gradient">Storyteller</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Whether you're a professional writer or just starting your creative journey
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {personas.map((persona, index) => {
            const Icon = persona.icon;
            return (
              <div
                key={index}
                className="glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 hover:scale-105 group text-center"
              >
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${persona.gradient} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">{persona.title}</h3>
                <p className="text-muted-foreground">{persona.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
