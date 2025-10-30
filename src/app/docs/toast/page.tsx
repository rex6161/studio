import { CodeBlock } from "@/components/code-block";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Annoyed } from "lucide-react";

const toastCode = `
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

function ToastDemo() {
  const { toast } = useToast();

  return (
    <Button
      onClick={() => {
        toast({
          title: "Scheduled: Catch up",
          description: "Friday, February 10, 2023 at 5:57 PM",
        });
      }}
    >
      Show Toast
    </Button>
  );
}
`;

export default function ToastPage() {
  return (
    <article className="prose prose-invert max-w-none dark:prose-invert">
      <div className="space-y-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Toast</h1>
        <p className="text-lg text-muted-foreground">
          A succinct message that appears temporarily to provide feedback.
        </p>
      </div>
      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Usage</h2>
          <p className="mt-2">
            Toasts are triggered via the <code className="font-code text-sm bg-muted p-1 rounded-sm">useToast</code> hook. Call the <code className="font-code text-sm bg-muted p-1 rounded-sm">toast()</code> function with a title and description.
          </p>
          <CodeBlock code={toastCode} lang="tsx" className="mt-4" />
        </section>
        
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Destructive Variant</h2>
          <p className="mt-2">
            For error messages, use the <code className="font-code text-sm bg-muted p-1 rounded-sm">destructive</code> variant.
          </p>
          <CodeBlock code={`toast({
  variant: "destructive",
  title: "Uh oh! Something went wrong.",
  description: "There was a problem with your request.",
})`} lang="tsx" className="mt-4" />
        </section>

        <Alert className="mt-8">
            <Annoyed className="h-4 w-4" />
            <AlertTitle>Component Coming Soon!</AlertTitle>
            <AlertDescription>
                This is a placeholder for the live, interactive component. The final version will be available here.
            </AlertDescription>
        </Alert>
      </div>
    </article>
  );
}
