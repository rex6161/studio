export function DotBackground({ children }: { children: React.ReactNode }) {
    return (
      <div className="relative">
        <div className="absolute inset-0 h-full w-full bg-background dot-bg [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)]"></div>
        {children}
      </div>
    );
  }
  