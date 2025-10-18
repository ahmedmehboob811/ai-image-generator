
import React from 'react';
import { SignInButton } from '@clerk/clerk-react';

const SignInPrompt: React.FC = () => {
  return (
    <div className="text-center bg-secondary p-12 rounded-lg shadow-2xl max-w-2xl mx-auto mt-16">
      <h2 className="text-3xl font-bold mb-4 text-text-primary">Welcome to the AI Image Generator</h2>
      <p className="text-text-secondary mb-8 text-lg">
        Unleash your creativity and generate stunning images from simple text prompts. Please sign in to begin your artistic journey.
      </p>
      <SignInButton mode="modal">
        <button className="bg-accent text-white font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition-colors duration-300 text-lg shadow-lg">
          Sign In or Create Account
        </button>
      </SignInButton>
    </div>
  );
};

export default SignInPrompt;
