import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Explorer',
    price: '$0',
    period: '/month',
    description: 'Perfect for trying out Plotline',
    features: [
      '3 stories per month',
      'Up to 2,000 words per story',
      'Basic genres (Fantasy, Sci-Fi, Mystery)',
      'Save & continue stories',
    ],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    name: 'Storyteller',
    price: '$12',
    period: '/month',
    description: 'For serious creators',
    features: [
      'Unlimited stories',
      'Unlimited length',
      'All genres + advanced options',
      'Style customization',
      'Collaborative mode',
      'Export to ebook/script',
      'Priority AI generation',
      'Plot twist button',
    ],
    cta: 'Go Pro',
    highlighted: true,
  },
  {
    name: 'Studio',
    price: 'Custom',
    period: '',
    description: 'For teams and enterprises',
    features: [
      'Everything in Pro',
      'API access',
      'Custom genre training',
      'White-label options',
      'Dedicated support',
      'Team collaboration tools',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="section-padding bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Choose Your{' '}
          <span className="text-gradient">Creative Journey</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Start free and upgrade as your stories grow
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 ${
                tier.highlighted
                  ? 'glass-strong border-2 border-primary relative scale-105'
                  : 'glass'
              } hover:scale-105 transition-all duration-300`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Recommended
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{tier.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to="/signup" className="block">
                <Button
                  className={`w-full ${
                    tier.highlighted ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {tier.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
