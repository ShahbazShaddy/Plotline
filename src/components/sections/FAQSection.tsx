import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';

const faqs = [
  {
    question: 'How does Plotline remember my story?',
    answer: 'Plotline uses advanced AI memory systems to track characters, plot points, settings, and tone throughout your entire story. Every choice you make is saved and influences future suggestions.',
  },
  {
    question: 'Can I edit AI-generated content?',
    answer: 'Absolutely! You have full control over every word. You can edit, rewrite, or completely replace any AI-generated content. Think of the AI as a collaborative partner, not a replacement for your creativity.',
  },
  {
    question: 'Do I own the stories I create?',
    answer: 'Yes! You retain full ownership and copyright of all stories you create on Plotline. Your creative work is yours to publish, share, or sell as you wish.',
  },
  {
    question: 'What genres are available?',
    answer: 'We support a wide range of genres including Fantasy, Sci-Fi, Horror, Romance, Mystery, Thriller, Historical Fiction, and more. Pro users get access to advanced genre blending and custom genre options.',
  },
  {
    question: 'Can I collaborate with friends?',
    answer: 'Yes! Pro users can invite collaborators to co-write stories. The AI helps mediate different writing styles and keeps the narrative consistent across multiple authors.',
  },
  {
    question: 'How do exports work?',
    answer: 'You can export your completed stories in multiple formats including EPUB (ebook), PDF, screenplay format, or comic book outline. Pro users get access to all export formats.',
  },
  {
    question: 'Is there a word limit?',
    answer: 'Free users can create stories up to 2,000 words. Pro users have unlimited length for their stories—write short stories or full-length novels!',
  },
  {
    question: 'How does the Plot Twist button work?',
    answer: 'The Plot Twist button (Pro feature) analyzes your current story and generates unexpected but narratively consistent twists. It\'s perfect for breaking through creative blocks or adding excitement to your story.',
  },
];

export default function FAQSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-secondary/10 to-background">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Questions? We've Got{' '}
          <span className="text-gradient">Answers</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Everything you need to know about Plotline
        </p>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass rounded-xl px-6 border-none"
              >
                <AccordionTrigger className="text-left hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
