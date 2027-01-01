import { LEDGER } from '../../content/site';
import Reveal from './Reveal';

const Ledger = () => (
  <section id="ledger" className="relative">
    <div aria-hidden="true" className="absolute inset-y-0 left-1/2 hidden w-px bg-neutral-950 md:block" />
    <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 lg:py-28">
      <h2 className="text-[clamp(3rem,7.4vw,7rem)] font-semibold leading-[0.95] tracking-[-0.045em] md:grid md:grid-cols-2">
        <span className="block text-red-700">In the red</span>{' '}
        <span className="block md:pl-12">In the black</span>
      </h2>
      <p className="mt-6 max-w-[40ch] text-[1.0625rem] leading-[1.65] text-neutral-700 md:mt-8">
        Three more ways GoBig could have lost money or trust, and what each one turned into.
      </p>

      <ol className="mt-12 lg:mt-16">
        {LEDGER.map((entry) => (
          <li key={entry.broke} className="border-t border-neutral-950 py-9 lg:py-12">
            <Reveal className="grid gap-y-5 md:grid-cols-2">
              <p className="max-w-[20ch] font-display text-[clamp(1.6rem,2.7vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.025em] text-red-700 md:pr-8">
                {entry.broke}
              </p>
              <p className="max-w-[26ch] font-display text-[clamp(1.6rem,2.7vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.025em] md:ml-12">
                {entry.became}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Ledger;
