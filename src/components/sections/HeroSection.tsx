import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Mail } from 'lucide-react';
import ChatDemo from '../features/ChatDemo';
import ContactDialog from '../features/ContactDialog';

export default function HeroSection() {
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  return (
    <section className="section-padding min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-background to-background -z-10"></div>
      
      <div className="container-custom text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight animate-fadeIn">
            Your AI Co-Author for{' '}
            <span className="text-gradient">Interactive Storytelling</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto animate-fadeIn">
            Create branching narratives, explore infinite possibilities, and bring your stories to life—one choice at a time.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeIn">
            <Link to="/signup">
              <Button className="btn-primary text-lg animate-pulse-glow">
                Start Writing Free
              </Button>
            </Link>
            <Button 
              variant="ghost" 
              className="btn-secondary text-lg group"
              onClick={() => setContactDialogOpen(true)}
            >
              <Mail className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Contact Us
            </Button>
          </div>

          {/* Demo Chat Window */}
          <div className="mt-16 animate-fadeIn">
            <ChatDemo />
          </div>
        </div>
      </div>

      <ContactDialog open={contactDialogOpen} onOpenChange={setContactDialogOpen} />
    </section>
  );
}
