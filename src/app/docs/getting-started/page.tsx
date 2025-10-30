import { CodeBlock } from "@/components/code-block";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

const installCode = `npm install motionwind
# or
yarn add motionwind`;

const tailwindConfigCode = `// tailwind.config.js
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}", 
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/motionwind/**/*.{js,jsx,ts,tsx}" // Add this line
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`;

const providerCode = `// App.tsx
import { MotionwindProvider } from 'motionwind';

export default function App() {
  return (
    <MotionwindProvider>
      {/* Your app content here */}
    </MotionwindProvider>
  );
}`;

export default function GettingStartedPage() {
  return (
    <article className="prose prose-invert max-w-none dark:prose-invert">
      <div className="space-y-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Getting Started</h1>
        <p className="text-lg text-muted-foreground">
          This guide will walk you through installing and configuring Motionwind in your React Native project.
        </p>
      </div>
      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Installation</h2>
          <p className="mt-2">
            First, you need to have a React Native project with NativeWind (Tailwind CSS) set up. If you don't, please follow the <a href="https://www.nativewind.dev/v2/getting-started/installation" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">NativeWind installation guide</a> first.
          </p>
          <p className="mt-2">
            Once your project is ready, install Motionwind from npm or yarn:
          </p>
          <CodeBlock code={installCode} lang="bash" className="mt-4" />
        </section>
        
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Configure Tailwind CSS</h2>
          <p className="mt-2">
            Next, you need to configure Tailwind CSS to scan Motionwind's component files for classes. Add the path to your <code className="font-code text-sm bg-muted p-1 rounded-sm">tailwind.config.js</code> file.
          </p>
          <CodeBlock code={tailwindConfigCode} lang="javascript" className="mt-4" />
        </section>

        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Add the Provider</h2>
          <p className="mt-2">
            For Motionwind components to work correctly, you need to wrap your application with the <code className="font-code text-sm bg-muted p-1 rounded-sm">MotionwindProvider</code>. This is typically done at the root of your app, in <code className="font-code text-sm bg-muted p-1 rounded-sm">App.tsx</code>.
          </p>
          <CodeBlock code={providerCode} lang="tsx" className="mt-4" />
        </section>
        
        <Alert className="mt-8">
          <Terminal className="h-4 w-4" />
          <AlertTitle>You're all set!</AlertTitle>
          <AlertDescription>
            You can now start using Motionwind components in your application. Check out the component documentation to see what's available.
          </AlertDescription>
        </Alert>
      </div>
    </article>
  );
}
