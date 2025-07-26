import { Hero } from "@/components/sections/hero";
import { WhyAuraNative } from "@/components/sections/why-auranative";
import { ComponentPreviews } from "@/components/sections/component-previews";
import { GetStartedPreview } from "@/components/sections/get-started-preview";
import { Cta } from "@/components/sections/cta";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <WhyAuraNative />
      <ComponentPreviews />
      <GetStartedPreview />
      <div className="px-4">
        <Separator className="my-20" />
      </div>
      <Cta />
    </div>
  );
}
