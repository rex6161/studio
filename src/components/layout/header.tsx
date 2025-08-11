'use client';

import Link from 'next/link';
import { Github } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const navLinks = [
  { href: '/docs/getting-started', label: 'Docs' },
  { href: '/generator', label: 'Generator' },
];

export function Header() {
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-6" />
            <span className="font-bold font-headline sm:inline-block">
              MomentumUI
            </span>
          </Link>
        </div>

        {isMobile ? (
          <div className="flex flex-1 items-center justify-end">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col h-full py-6">
                    <Link href="/" className="mr-6 flex items-center space-x-2 mb-8">
                        <Logo className="h-6 w-6" />
                        <span className="font-bold font-headline">MomentumUI</span>
                    </Link>
                    <nav className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                            key={link.href}
                            href={link.href}
                            className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors"
                            >
                            {link.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="mt-auto">
                        <Button asChild className="w-full">
                            <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            >
                            <Github className="mr-2 h-4 w-4" />
                            GitHub
                            </a>
                        </Button>
                    </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-between">
            <nav className="flex items-center gap-6 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" asChild>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repository"
                >
                  <Github className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
