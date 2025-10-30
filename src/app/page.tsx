import { Hero } from "@/components/sections/hero";
import { WhyMotionwind } from "@/components/sections/why-motionwind";
import { ComponentPreviews } from "@/components/sections/component-previews";
import { GetStartedPreview } from "@/components/sections/get-started-preview";
import { Cta } from "@/components/sections/cta";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <WhyMotionwind />
      <ComponentPreviews />
      <GetStartedPreview />
      <div className="px-4">
        <Separator className="my-20" />
      </div>
      <Cta />
    </div>
  );
}
