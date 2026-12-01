import Link from "next/link";
import { Sparkles } from "lucide-react";
import { AuroraBackground } from "@/components/velora/aurora-background";
import { DotPattern } from "@/components/velora/grid-pattern";
import { AnimatedGradientText } from "@/components/velora/animated-gradient-text";
import { BlurFade } from "@/components/velora/blur-fade";
import { STATS } from "@/lib/home-data";

/**
 * Homepage hero (Velora aurora style, dark navy): drifting aurora blobs,
 * dotted backdrop, big Lalezar headline with a gold gradient on "بلا خوف".
 * Replaces the old split hero + 3D wheel.
 */
export function HeroAurora() {
  return (
    <section className="relative isolate overflow-hidden bg-[#121322] text-white">
      <AuroraBackground intensity="medium" />
      <DotPattern
        aria-hidden
        className="absolute inset-0 -z-10 size-full fill-white/10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div className="relative mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <BlurFade>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur">
            <Sparkles className="size-4 text-[#f2b233]" />
            مجاني · بدون تسجيل
          </span>
        </BlurFade>
        <h1 className="mt-8 font-display text-[clamp(64px,10vw,120px)] leading-[0.95]">
          الباك
          <br />
          <AnimatedGradientText className="from-[#f2b233] via-[#ffe9a8] to-[#f2b233]">
            بلا خوف
          </AnimatedGradientText>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80">
          ملخصات الدروس، امتحانات وطنية حقيقية بتصحيح مفصل، وحاسبة معدل لكل شعبة. مجاناً وبدون تسجيل.
        </p>
        <BlurFade delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/examens"
              className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#f2b233] via-[#ffe9a8] to-[#f2b233] bg-[length:200%_auto] px-8 font-bold text-[#121322] shadow-lg shadow-[#f2b233]/25 transition-transform duration-300 hover:scale-[1.03] motion-safe:animate-shimmer"
            >
              تصفح الامتحانات المصححة
            </Link>
            <Link
              href="/calculateur"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 bg-white/10 px-8 font-medium text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              احسب معدلك
            </Link>
          </div>
        </BlurFade>
        <BlurFade delay={0.3}>
          <p className="mt-8 text-sm text-white/60">
            {STATS.exams} امتحانات وطنية مصححة · دروس ملخصة لكل المواد · حاسبة معدل لكل شعبة
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
