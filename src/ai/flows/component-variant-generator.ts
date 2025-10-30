'use server';

/**
 * @fileOverview An AI-powered tool that suggests component variants based on design heuristics.
 *
 * - generateComponentVariants - A function that generates component variants.
 * - ComponentVariantInput - The input type for the generateComponentVariants function.
 * - ComponentVariantOutput - The return type for the generateComponentVariants function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComponentVariantInputSchema = z.object({
  componentName: z.string().describe('The name of the component to generate variants for.'),
  baseStyle: z.string().describe('The base Tailwind CSS style for the component.'),
  numVariants: z.number().int().min(1).max(5).default(3).describe('The number of component variants to generate.'),
});
export type ComponentVariantInput = z.infer<typeof ComponentVariantInputSchema>;

const ComponentVariantOutputSchema = z.object({
  variants: z.array(
    z.object({
      name: z.string().describe('The name of the variant.'),
      style: z.string().describe('The Tailwind CSS style for the variant.'),
      description: z.string().describe('A description of the variant.'),
    })
  ).describe('The generated component variants.'),
});
export type ComponentVariantOutput = z.infer<typeof ComponentVariantOutputSchema>;

export async function generateComponentVariants(input: ComponentVariantInput): Promise<ComponentVariantOutput> {
  return generateComponentVariantsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'componentVariantPrompt',
  input: {schema: ComponentVariantInputSchema},
  output: {schema: ComponentVariantOutputSchema},
  prompt: `You are an AI-powered tool that suggests component variants based on design heuristics for Motionwind components using Tailwind CSS.

You will receive the component name, the base style, and the number of variants to generate.

Component Name: {{{componentName}}}
Base Style: {{{baseStyle}}}
Number of Variants: {{{numVariants}}}

Generate {{numVariants}} distinct variants of the component, each with a unique name, Tailwind CSS style, and description.
Consider different styling approaches, such as color schemes, sizes, states (e.g., hover, active, disabled), and visual effects (e.g., shadows, gradients).
Ensure that the generated styles are compatible with NativeWind.

Output the variants in the following JSON format:

{{outputSchema}}`,
});

const generateComponentVariantsFlow = ai.defineFlow(
  {
    name: 'generateComponentVariantsFlow',
    inputSchema: ComponentVariantInputSchema,
    outputSchema: ComponentVariantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
