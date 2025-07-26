import { ComponentGenerator } from "./component-generator";

export default function GeneratorPage() {
  return (
    <div className="container py-10">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          AI Component Variant Generator
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Unleash your creativity. Describe a component and its base style, and let our AI suggest unique variants based on modern design heuristics.
        </p>
      </div>
      <ComponentGenerator />
    </div>
  );
}
