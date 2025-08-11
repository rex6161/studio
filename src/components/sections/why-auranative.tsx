import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Smartphone, Wind, Sparkles, Zap, PackageX, Rocket } from "lucide-react";

const features = [
    {
        icon: <Smartphone className="h-8 w-8 text-accent" />,
        title: "Mobile-First Only",
        description: "Designed exclusively for mobile apps. No web compromises, just pure native performance and feel."
    },
    {
        icon: <Wind className="h-8 w-8 text-accent" />,
        title: "Tailwind Powered",
        description: "Utilizes NativeWind to bring the full power and developer experience of Tailwind CSS to React Native."
    },
    {
        icon: <Sparkles className="h-8 w-8 text-accent" />,
        title: "Built From Scratch",
        description: "Not a clone or fork. MomentumUI introduces a new UI philosophy for mobile, built from the ground up."
    },
    {
        icon: <Zap className="h-8 w-8 text-accent" />,
        title: "Beautifully Animated",
        description: "Smooth, performant animations powered by Moti & Reanimated to create a delightful user experience."
    },
    {
        icon: <PackageX className="h-8 w-8 text-accent" />,
        title: "Zero Dependencies",
        description: "No reliance on heavy web libraries or Material UI. Just clean, minimal, and performance-oriented code."
    },
    {
        icon: <Rocket className="h-8 w-8 text-accent" />,
        title: "Developer-First",
        description: "Focus on an ergonomic API, great documentation, and a seamless developer experience to help you ship faster."
    }
]

export function WhyMomentumUI() {
    return (
        <section className="py-20 sm:py-28">
            <div className="container">
                <div className="text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Why Choose MomentumUI?
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        MomentumUI isn't just another component library. It's a statement.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, i) => (
                        <Card key={i} className="bg-card/50 hover:bg-card/90 transition-colors duration-300 transform hover:-translate-y-1">
                            <CardHeader>
                                {feature.icon}
                                <CardTitle className="mt-4 font-headline">{feature.title}</CardTitle>
                                <CardDescription className="mt-2 text-base">
                                    {feature.description}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
