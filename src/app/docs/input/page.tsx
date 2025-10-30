import { CodeBlock } from "@/components/code-block";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CaseSensitive } from "lucide-react";

export default function InputPage() {
  return (
    <article className="prose prose-invert max-w-none dark:prose-invert">
      <div className="space-y-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Input</h1>
        <p className="text-lg text-muted-foreground">
          A customizable input field for forms and text entry.
        </p>
      </div>
      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Usage</h2>
          <p className="mt-2">
            The input component is a standard text field that can be used in any form.
          </p>
          <CodeBlock code={`<Input placeholder="Enter your email..." />`} lang="tsx" className="mt-4" />
        </section>
        
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Example</h2>
           <div className="mt-4 p-8 border rounded-lg bg-card">
              {/* Placeholder for actual Input component */}
              <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm" placeholder="Email address" />
           </div>
        </section>

        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">With Label</h2>
          <p className="mt-2">
            You can pair the input with a label for better accessibility and user experience.
          </p>
          <CodeBlock code={`<div>
  <Label htmlFor="email">Email</Label>
  <Input id="email" placeholder="m@example.com" />
</div>`} lang="tsx" className="mt-4" />
        </section>
        
        <Alert className="mt-8">
            <CaseSensitive className="h-4 w-4" />
            <AlertTitle>Component Coming Soon!</AlertTitle>
            <AlertDescription>
                This is a placeholder for the live, interactive component. The final version will be available here.
            </AlertDescription>
        </Alert>
      </div>
    </article>
  );
}
