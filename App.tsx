import React from 'react';
import { ClerkProvider, SignedIn, SignedOut } from '@clerk/clerk-react';
import Header from './components/Header';
import ImageGenerator from './components/ImageGenerator';
import LandingPage from './components/LandingPage';

const CLERK_PUBLISHABLE_KEY = "pk_test_aW5mb3JtZWQtbXVzdGFuZy00Ni5jbGVyay5hY2NvdW50cy5kZXYk";

function App() {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <div className="min-h-screen bg-primary font-sans">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <SignedIn>
            <ImageGenerator />
          </SignedIn>
          <SignedOut>
            <LandingPage />
          </SignedOut>
        </main>
      </div>
    </ClerkProvider>
  );
}

export default App;