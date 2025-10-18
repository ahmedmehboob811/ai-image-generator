import React from 'react';
import { SignInButton } from '@clerk/clerk-react';
import { WandIcon, PaletteIcon, StarIcon } from './icons';

const PlaceholderImage: React.FC<{ className?: string, title: string }> = ({ className, title }) => (
    <div className={`aspect-square bg-secondary/50 rounded-lg flex items-center justify-center p-4 border border-primary ${className}`}>
        <div className="text-center text-text-secondary">
            <svg width="100%" height="100%" viewBox="0 0 100 100" className="opacity-20">
                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#007BFF', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#2a2a2a', stopOpacity: 1 }} />
                    </linearGradient>
                </defs>
                <rect width="100" height="100" rx="10" fill="url(#grad1)" />
            </svg>
            <p className="absolute text-sm font-mono">{title}</p>
        </div>
    </div>
);


const LandingPage: React.FC = () => {
  const features = [
    {
      icon: <WandIcon className="w-8 h-8 text-accent mb-4" />,
      title: 'Instant Creation',
      description: 'Go from a simple text prompt to a stunning, high-quality image in just a few seconds.',
    },
    {
      icon: <PaletteIcon className="w-8 h-8 text-accent mb-4" />,
      title: 'Artistic Control',
      description: 'Fine-tune your creations with different styles and negative prompts to get the perfect result.',
    },
    {
      icon: <StarIcon className="w-8 h-8 text-accent mb-4" />,
      title: 'High-Resolution',
      description: 'Generate beautiful, high-resolution images suitable for any purpose, from social media to print.',
    },
  ];

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="text-center mt-16">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-text-primary tracking-tighter">
          Bring Your Imagination to Life with <span className="text-accent">AI</span>
        </h1>
        <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8">
          Generate stunning, unique images from text in seconds. Your creativity is the only limit.
        </p>
        <SignInButton mode="modal">
          <button className="bg-accent text-white font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition-all duration-300 text-lg shadow-lg transform hover:scale-105">
            Start Creating for Free
          </button>
        </SignInButton>
      </section>

      {/* Gallery Section */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <PlaceholderImage title="A futuristic cityscape" />
          <PlaceholderImage title="A dragon in a forest" className="sm:mt-16" />
          <PlaceholderImage title="An astronaut on Mars" />
          <PlaceholderImage title="A surreal underwater world" className="hidden md:flex" />
          <PlaceholderImage title="A cyberpunk alleyway" className="hidden md:flex sm:mt-16" />
          <PlaceholderImage title="A photorealistic cat portrait" className="hidden md:flex" />
        </div>
      </section>

      {/* Features Section */}
      <section className="text-center">
        <h2 className="text-4xl font-bold mb-12">Powerful Features at Your Fingertips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-secondary p-8 rounded-lg">
              {feature.icon}
              <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
              <p className="text-text-secondary">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center bg-secondary p-12 rounded-lg">
        <h2 className="text-4xl font-bold mb-4">Ready to Start Creating?</h2>
        <p className="text-text-secondary mb-8 text-lg">
          Join now and turn your ideas into visual masterpieces.
        </p>
        <SignInButton mode="modal">
            <button className="bg-accent text-white font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition-colors duration-300 text-lg shadow-lg">
                Sign In & Generate
            </button>
        </SignInButton>
      </section>
    </div>
  );
};

export default LandingPage;
