import { useEffect, useState } from 'react';

const storySnippets = [
  { text: 'The Last AI Detective investigated a murder only machines could solve...', genre: 'Cyberpunk' },
  { text: 'She opened the ancient grimoire, unleashing powers lost for centuries...', genre: 'Fantasy' },
  { text: 'The spaceship drifted silently, its crew mysteriously vanished...', genre: 'Sci-Fi' },
  { text: 'His heart raced as he decoded the secret message in the painting...', genre: 'Mystery' },
  { text: 'Their eyes met across the crowded ballroom, destiny in motion...', genre: 'Romance' },
  { text: 'The shadow moved independently, defying all natural laws...', genre: 'Horror' },
];

export default function SocialProofSection() {
  const [count, setCount] = useState(2847);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + Math.floor(Math.random() * 3));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-padding">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Stories Being Written{' '}
          <span className="text-gradient">Right Now</span>
        </h2>
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass-strong rounded-full px-6 py-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <span className="text-2xl font-bold text-primary">{count.toLocaleString()}</span>
            <span className="text-muted-foreground">stories created today</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {storySnippets.map((snippet, index) => (
            <div
              key={index}
              className="glass rounded-xl p-6 hover:glass-strong transition-all duration-300 hover:scale-105 animate-fadeIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent"></div>
                <span className="text-xs font-semibold text-primary">{snippet.genre}</span>
              </div>
              <p className="text-sm text-muted-foreground italic">
                "{snippet.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
