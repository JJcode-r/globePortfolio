import { HERO } from '../../content/site';
import SettlementPath from './SettlementPath';

const PORTRAIT =
  'https://pub-b5a150bb321345d8b75dc53ad13f4d10.r2.dev/portfolioHero2.webp';

const Hero = ({ onHire, onProject }: { onHire: () => void; onProject: () => void }) => (
  <section id="top" className="mx-auto max-w-6xl overflow-x-clip px-6">
    <div className="grid items-center gap-x-16 gap-y-10 py-12 md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[minmax(0,1fr)_300px] lg:py-14">
      <div>
        <h1 className="text-[clamp(2.7rem,6.1vw,4.9rem)] font-semibold leading-[1] tracking-[-0.035em]">
          {HERO.headline}
        </h1>
        <p className="mt-7 max-w-[54ch] text-[1.125rem] leading-[1.65] text-neutral-700">
          {HERO.pitch}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onHire}
            className="pressable rounded-full bg-gold px-5 py-3.5 sm:px-7 text-[15px] font-semibold text-neutral-950 hover:bg-yellow-300"
          >
            Hire me for a role
          </button>
          <button
            type="button"
            onClick={onProject}
            className="pressable rounded-full border border-neutral-900/20 px-5 py-3.5 sm:px-7 text-[15px] font-medium text-neutral-800 hover:border-neutral-900/50"
          >
            Start a project
          </button>
        </div>
      </div>

      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-neutral-800 md:aspect-[4/5]">
        <img
          src={PORTRAIT}
          alt="Joshua Igburu"
          width={1120}
          height={1404}
          fetchPriority="high"
          className="h-full w-full origin-[50%_10%] scale-[1.55] object-cover object-top"
        />
      </div>
    </div>

    <SettlementPath />
  </section>
);

export default Hero;
