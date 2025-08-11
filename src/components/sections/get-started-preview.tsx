import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const installCode = `npm install momentum-ui
# or
yarn add momentum-ui`;

export function GetStartedPreview() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Get Started in Minutes
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Integrating MomentumUI into your project is simple. Follow our guide to get up and running, and start building beautiful mobile apps today.
            </p>
            <Button asChild className="mt-8" size="lg">
              <Link href="/docs/getting-started">
                Read Full Guide <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div>
            <CodeBlock code={installCode} lang="bash" />
          </div>
        </div>
      </div>
    </section>
  );
}
