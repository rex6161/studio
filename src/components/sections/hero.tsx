import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Github } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { VortexBackground } from '@/components/ui/vortex-background';

export function Hero() {
  return (
    <section className="relative">
      <VortexBackground>
        <div className="relative z-10 py-20 sm:py-28 md:py-32 lg:py-40">
          <div className="container text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Build Mobile.{' '}
              <span className="bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent">
                Build Beautiful.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg tracking-tight text-muted-foreground md:text-xl">
              AuraNative is a mobile-only UI library for React Native, giving you
              beautiful, animated, and fully themeable components out-of-the-box.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/docs/getting-started">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-5 w-5" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>
        </div>
      </VortexBackground>
    </section>
  );
}
