import { AuroraBackground } from "@/components/velora/aurora-background";
import { DotPattern } from "@/components/velora/grid-pattern";

/**
 * Dark aurora shell for inner-page heroes. Wrap a page's existing hero
 * content in it (replacing the old flat-blue header) to give every section
 * the same navy + aurora look as the homepage hero.
 */
export function AuroraHeroShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#121322] text-white">
      <AuroraBackground intensity="subtle" />
      <DotPattern
        aria-hidden
        className="absolute inset-0 -z-10 size-full fill-white/10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      {children}
    </section>
  );
}
