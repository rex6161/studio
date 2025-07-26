'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { generateComponentVariants, type ComponentVariantOutput } from '@/ai/flows/component-variant-generator';
import { useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  componentName: z.string().min(2, 'Component name must be at least 2 characters.').max(50),
  baseStyle: z.string().min(10, 'Base style must be at least 10 characters.'),
  numVariants: z.number().min(1).max(5),
});

export function ComponentGenerator() {
  const [generationResult, setGenerationResult] = useState<ComponentVariantOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      componentName: 'Button',
      baseStyle: 'bg-primary text-primary-foreground rounded-lg px-4 py-2',
      numVariants: 3,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGenerationResult(null);
    try {
      const result = await generateComponentVariants(values);
      setGenerationResult(result);
    } catch (error) {
      console.error('Error generating variants:', error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'There was an error generating the component variants. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto mt-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generator Settings</CardTitle>
          <CardDescription>Provide the details for the component you want to generate variants for.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="componentName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Component Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Button, Card, Input" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="baseStyle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Base Tailwind CSS Style</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., bg-blue-500 text-white p-4 rounded-md"
                        className="font-code"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Provide the base NativeWind (Tailwind) classes for the component.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="numVariants"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Variants: {field.value}</FormLabel>
                    <FormControl>
                      <Slider
                        min={1}
                        max={5}
                        step={1}
                        defaultValue={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate Variants
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      {isLoading && (
        <div className="text-center mt-12">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">Generating suggestions...</p>
        </div>
      )}
      {generationResult && (
        <div className="mt-12">
            <h2 className="font-headline text-2xl font-bold text-center mb-8">Generated Variants</h2>
            <div className="grid gap-6">
                {generationResult.variants.map((variant, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <CardTitle className="font-headline">{variant.name}</CardTitle>
                            <CardDescription>{variant.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <CodeBlock code={variant.style} lang="css" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
