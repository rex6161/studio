import { CodeBlock } from "@/components/code-block";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Hand } from "lucide-react";

export default function ButtonPage() {
  return (
    <article className="prose prose-invert max-w-none dark:prose-invert">
      <div className="space-y-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Button</h1>
        <p className="text-lg text-muted-foreground">
            A versatile button component with multiple styles, sizes, and states.
        </p>
      </div>
      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Usage</h2>
          <p className="mt-2">
            The button component can be used for any interactive action. It comes with several variants for different purposes.
          </p>
          <CodeBlock code={`<Button>Click Me</Button>`} lang="tsx" className="mt-4" />
        </section>
        
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Variants</h2>
          <p className="mt-2">
            Use the <code className="font-code text-sm bg-muted p-1 rounded-sm">variant</code> prop to change the button's appearance. Available variants are <code className="font-code text-sm bg-muted p-1 rounded-sm">default</code>, <code className="font-code text-sm bg-muted p-1 rounded-sm">destructive</code>, <code className="font-code text-sm bg-muted p-1 rounded-sm">outline</code>, <code className="font-code text-sm bg-muted p-1 rounded-sm">secondary</code>, <code className="font-code text-sm bg-muted p-1 rounded-sm">ghost</code>, and <code className="font-code text-sm bg-muted p-1 rounded-sm">link</code>.
          </p>
          <div className="mt-4 p-8 border rounded-lg bg-card flex flex-wrap gap-4 justify-center items-center">
             {/* Placeholder for actual button components */}
             <div className="bg-primary text-primary-foreground py-2 px-4 rounded-md">Default</div>
             <div className="bg-destructive text-destructive-foreground py-2 px-4 rounded-md">Destructive</div>
             <div className="border border-input bg-background py-2 px-4 rounded-md">Outline</div>
             <div className="bg-secondary text-secondary-foreground py-2 px-4 rounded-md">Secondary</div>
          </div>
        </section>

        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Sizes</h2>
          <p className="mt-2">
            The button is available in different sizes using the <code className="font-code text-sm bg-muted p-1 rounded-sm">size</code> prop.
          </p>
          <CodeBlock code={`<Button size="lg">Large Button</Button>`} lang="tsx" className="mt-4" />
        </section>
        
        <Alert className="mt-8">
            <Hand className="h-4 w-4" />
            <AlertTitle>Component Coming Soon!</AlertTitle>
            <AlertDescription>
                This is a placeholder for the live, interactive component. The final version will be available here.
            </AlertDescription>
        </Alert>
      </div>
    </article>
  );
}
