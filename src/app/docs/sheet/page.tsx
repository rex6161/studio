import { CodeBlock } from "@/components/code-block";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PanelBottomOpen } from "lucide-react";

const sheetCode = `
<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Are you sure absolutely sure?</SheetTitle>
      <SheetDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>
`;

export default function SheetPage() {
  return (
    <article className="prose prose-invert max-w-none dark:prose-invert">
      <div className="space-y-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Sheet</h1>
        <p className="text-lg text-muted-foreground">
          A slide-in panel for displaying content from the side of the screen.
        </p>
      </div>
      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Usage</h2>
          <p className="mt-2">
            The sheet component is perfect for side navigation, forms, or any content that should appear overlaid without navigating away.
          </p>
          <CodeBlock code={sheetCode} lang="tsx" className="mt-4" />
        </section>
        
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Sides</h2>
          <p className="mt-2">
            You can change the side from which the sheet appears using the <code className="font-code text-sm bg-muted p-1 rounded-sm">side</code> prop on <code className="font-code text-sm bg-muted p-1 rounded-sm">SheetContent</code>. It can be <code className="font-code text-sm bg-muted p-1 rounded-sm">top</code>, <code className="font-code text-sm bg-muted p-1 rounded-sm">bottom</code>, <code className="font-code text-sm bg-muted p-1 rounded-sm">left</code>, or <code className="font-code text-sm bg-muted p-1 rounded-sm">right</code>.
          </p>
        </section>

        <Alert className="mt-8">
            <PanelBottomOpen className="h-4 w-4" />
            <AlertTitle>Component Coming Soon!</AlertTitle>
            <AlertDescription>
                This is a placeholder for the live, interactive component. The final version will be available here.
            </AlertDescription>
        </Alert>
      </div>
    </article>
  );
}
