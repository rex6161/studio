import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';

const components = [
  {
    value: 'button',
    label: 'Button',
    description: 'Performant, customizable buttons with multiple variants for primary, secondary, and destructive actions. Full support for icons and loading states.',
    image: 'https://placehold.co/400x800',
    hint: 'mobile ui button'
  },
  {
    value: 'sheet',
    label: 'Sheet',
    description: 'An animated, draggable bottom sheet component perfect for modals, drawers, and context menus. Built with Reanimated for smooth interactions.',
    image: 'https://placehold.co/400x800',
    hint: 'mobile ui sheet'
  },
  {
    value: 'input',
    label: 'Input',
    description: 'Elegant and accessible text inputs with support for labels, error states, icons, and different variants. Styled with Tailwind for easy customization.',
    image: 'https://placehold.co/400x800',
    hint: 'mobile ui input'
  },
  {
    value: 'toast',
    label: 'Toast',
    description: 'Subtle, non-intrusive toast notifications to provide feedback. Highly customizable for different states like success, error, and info.',
    image: 'https://placehold.co/400x800',
    hint: 'mobile ui toast'
  },
];

export function ComponentPreviews() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/30 dark:bg-secondary/20">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Beautiful Components, Ready to Use
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explore a few of our handcrafted components. Every component is designed for mobile and fully themeable.
          </p>
        </div>
        <div className="mt-12">
          <Tabs defaultValue="button" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
              {components.map((comp) => (
                <TabsTrigger key={comp.value} value={comp.value}>{comp.label}</TabsTrigger>
              ))}
            </TabsList>
            {components.map((comp) => (
              <TabsContent key={comp.value} value={comp.value} className="mt-8">
                <Card className="overflow-hidden">
                  <div className="grid md:grid-cols-2">
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <h3 className="font-headline text-2xl font-bold">{comp.label}</h3>
                      <p className="mt-4 text-muted-foreground text-lg">{comp.description}</p>
                    </div>
                    <div className="bg-muted p-8 flex items-center justify-center">
                        <div className="relative w-[300px] h-[600px] shadow-2xl rounded-3xl overflow-hidden border-4 border-foreground/50">
                            <Image
                                src={comp.image}
                                alt={`${comp.label} component preview`}
                                fill
                                style={{ objectFit: 'cover' }}
                                data-ai-hint={comp.hint}
                            />
                        </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
