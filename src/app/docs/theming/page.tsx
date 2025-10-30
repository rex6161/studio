import { CodeBlock } from "@/components/code-block";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Palette } from "lucide-react";

const providerThemeCode = `// App.tsx
import { MotionwindProvider } from 'motionwind';

const customTheme = {
  // Your custom theme overrides
  colors: {
    primary: '#ff6347', // Custom primary color
  },
};

export default function App() {
  return (
    <MotionwindProvider theme={customTheme}>
      {/* Your app content here */}
    </MotionwindProvider>
  );
}`;

const tailwindThemeCode = `// tailwind.config.js
module.exports = {
  // ...
  theme: {
    extend: {
      colors: {
        primary: '#ff6347',
        // other custom colors
      }
    },
  },
  // ...
}`;

export default function ThemingPage() {
  return (
    <article className="prose prose-invert max-w-none dark:prose-invert">
      <div className="space-y-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Theming</h1>
        <p className="text-lg text-muted-foreground">
          Motionwind is designed to be fully themeable. You can customize colors, fonts, and component variants to match your brand's identity.
        </p>
      </div>
      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Customizing with NativeWind</h2>
          <p className="mt-2">
            The most straightforward way to theme Motionwind is by extending your Tailwind CSS configuration for NativeWind. Since Motionwind components use standard Tailwind utility classes, any changes you make in <code className="font-code text-sm bg-muted p-1 rounded-sm">tailwind.config.js</code> will apply to the components in your React Native app.
          </p>
          <p className="mt-2">
            For example, to change the primary color used in components like <code className="font-code text-sm bg-muted p-1 rounded-sm">Button</code>, you can override the <code className="font-code text-sm bg-muted p-1 rounded-sm">primary</code> color in your theme:
          </p>
          <CodeBlock code={tailwindThemeCode} lang="javascript" className="mt-4" />
        </section>
        
        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Using the Theme Provider</h2>
          <p className="mt-2">
            For more advanced theming or dynamic theme switching (like light/dark mode), you can pass a theme object to the <code className="font-code text-sm bg-muted p-1 rounded-sm">MotionwindProvider</code>. This object will be deeply merged with the default theme.
          </p>
          <CodeBlock code={providerThemeCode} lang="tsx" className="mt-4" />
        </section>

        <section>
          <h2 className="font-headline text-2xl font-semibold tracking-tight">Dark Mode</h2>
          <p className="mt-2">
            Motionwind has first-class support for dark mode. NativeWind respects the color scheme settings of the device or your app's manual override. You can define dark mode colors in your Tailwind configuration using the <code className="font-code text-sm bg-muted p-1 rounded-sm">dark:</code> variant.
          </p>
        </section>
        
        <Alert className="mt-8">
          <Palette className="h-4 w-4" />
          <AlertTitle>Complete Control</AlertTitle>
          <AlertDescription>
            Between Tailwind's configuration and the theme provider, you have complete control over the appearance of every component.
          </AlertDescription>
        </Alert>
      </div>
    </article>
  );
}
