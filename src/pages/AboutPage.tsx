import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ParticleBackground from '../components/features/ParticleBackground';
import { Target, Heart, Lightbulb } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />
      <Header />
      
      <main className="relative z-10 pt-32 pb-20">
        <div className="container-custom px-4 md:px-8">
          {/* Hero */}
          <div className="text-center mb-20 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-gradient">Plotline</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              We believe that everyone has a story to tell, and AI can be the perfect co-author to help bring those stories to life.
            </p>
          </div>

          {/* Mission */}
          <div className="glass-strong rounded-2xl p-12 mb-16">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Plotline was born from a simple observation: writer's block isn't a lack of creativity—it's the overwhelming pressure of infinite possibilities. We created an AI co-author that doesn't replace human creativity but amplifies it, offering suggestions, branching paths, and endless inspiration while you maintain complete creative control.
                </p>
              </div>
              <div className="flex-1 glass rounded-xl p-8 aspect-square flex items-center justify-center">
                <Target className="w-48 h-48 text-primary/20" />
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="glass-strong rounded-2xl p-8">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-pink-500" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Creator-First</h3>
              <p className="text-muted-foreground">
                Every feature we build starts with one question: "Does this empower creators?" Your stories are yours. Your rights are protected. Your creativity is celebrated.
              </p>
            </div>

            <div className="glass-strong rounded-2xl p-8">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-6">
                <Lightbulb className="w-7 h-7 text-cyan-500" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Innovation</h3>
              <p className="text-muted-foreground">
                We're constantly pushing the boundaries of what AI can do for storytelling. From advanced memory systems to collaborative features, we're building the future of creative writing.
              </p>
            </div>
          </div>

          {/* Story */}
          <div className="glass-strong rounded-2xl p-12">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Story</h2>
            <div className="max-w-3xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Plotline started in 2024 when a group of writers, game designers, and AI researchers realized that generative AI could be more than just a tool—it could be a true creative partner.
              </p>
              <p>
                We spent months refining our AI models, not to write stories for people, but to write stories with them. We studied narrative structure, genre conventions, character development, and the creative process itself.
              </p>
              <p>
                Today, thousands of writers use Plotline every day. Some are professional authors looking to brainstorm faster. Others are role-players creating D&D campaigns. Many are people who never thought they could write, discovering that with the right partner, they absolutely can.
              </p>
              <p className="font-semibold text-foreground">
                Every story created on Plotline is a testament to human creativity amplified by AI. That's what we're building. That's our mission.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
