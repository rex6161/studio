import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="container text-center">
        <div className="relative rounded-2xl bg-gradient-to-br from-primary/80 via-primary to-accent/70 p-8 md:p-16">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to build beautiful mobile apps?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Dive into the documentation, explore the components, and see how MomentumUI can transform your React Native development workflow.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-10">
            <Link href="/docs/getting-started">
              Explore the Docs
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
