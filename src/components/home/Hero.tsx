import { HERO } from '../../content/site';

const Hero = ({ onHire, onProject }: { onHire: () => void; onProject: () => void }) => (
  <section id="top" className="overflow-x-clip text-ink">
    <div className="relative mx-auto flex h-svh min-h-[560px] max-w-[1440px] flex-col">
      <div className="hero-figure">
        <img
          src="/portrait/figure.webp"
          alt="Joshua Igburu, standing with his hands in his pockets"
          width="580"
          height="1404"
          className="arrive"
          fetchPriority="high"
        />
      </div>

      <div className="relative -mt-8 px-5 pb-10 sm:px-10 lg:mt-auto lg:pb-16">
        <h1 className="rise max-w-[11ch] text-[clamp(2rem,10.6vw,2.9rem)] leading-[1] lg:text-[clamp(3.4rem,5.3vw,5.25rem)]">
          {HERO.headline}
        </h1>
        <p className="rise mt-6 max-w-[44ch] text-[1.0625rem] leading-[1.6]">{HERO.pitch}</p>
        <div className="rise mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <button
            type="button"
            onClick={onHire}
            className="btn bg-ink text-ink-flip hover:opacity-85"
          >
            Hire me for a role
          </button>
          <button
            type="button"
            onClick={onProject}
            className="py-2 text-[15px] font-semibold underline decoration-ink/35 decoration-1 underline-offset-[6px] hover:decoration-ink"
          >
            Start a project
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
