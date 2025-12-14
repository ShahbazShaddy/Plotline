import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const demoMessages: Message[] = [
  {
    role: 'user',
    content: 'I want to write a cyberpunk mystery story',
  },
  {
    role: 'assistant',
    content: 'Neon rain streaked down the window of Detective Kai\'s office. The holographic message flickered: "They found another body in Sector 7. Same neural implant signature."',
  },
  {
    role: 'user',
    content: 'Kai decides to investigate the scene personally',
  },
  {
    role: 'assistant',
    content: 'The crime scene was a rooftop garden, an oasis of green in the concrete jungle. The victim lay among synthetic flowers, their eyes still displaying the last data stream they\'d seen...',
  },
];

export default function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex >= demoMessages.length) {
      // Reset after a delay
      const timer = setTimeout(() => {
        setMessages([]);
        setCurrentIndex(0);
      }, 3000);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setIsTyping(true);
      
      setTimeout(() => {
        setMessages((prev) => [...prev, demoMessages[currentIndex]]);
        setIsTyping(false);
        setCurrentIndex((prev) => prev + 1);
      }, 1000);
    }, 1500);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <div className="glass-strong rounded-2xl p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-destructive"></div>
        <div className="w-3 h-3 rounded-full bg-accent"></div>
        <div className="w-3 h-3 rounded-full bg-primary"></div>
        <span className="ml-2 text-sm text-muted-foreground">Story Demo</span>
      </div>

      <div className="space-y-4 min-h-[300px]">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-4 ${
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'glass border border-white/10'
              }`}
            >
              <p className="text-sm">{message.content}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start animate-fadeIn">
            <div className="glass border border-white/10 rounded-lg p-4 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">AI is writing...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
