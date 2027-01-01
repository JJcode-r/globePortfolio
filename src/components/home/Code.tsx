import { useState } from 'react';
import { CODE, NOTES, REPO_URL, SOURCE_URL } from '../../content/excerpt';

const Code = () => {
  const [active, setActive] = useState(0);
  const [from, to] = NOTES[active].lines;

  return (
    <section id="code" className="bg-night text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 lg:py-28">
        <h2 className="max-w-[14ch] text-[clamp(3rem,7.4vw,7rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          Don't trust me, read it
        </h2>

        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <figure className="min-w-0">
            <pre
              tabIndex={0}
              aria-label="Wallet credit code"
              className="-mx-5 overflow-x-auto font-mono text-[13px] leading-[1.9] sm:-mx-10 lg:mx-0 lg:text-[15px]"
            >
              <code className="block w-max min-w-full">
                {CODE.map((line, i) => {
                  const on = i >= from && i <= to;
                  return (
                    <span
                      key={i}
                      className={`block px-5 transition-[background-color,color] duration-200 sm:px-10 lg:px-4 ${
                        on ? 'bg-gold font-medium text-neutral-950' : 'text-white/60'
                      }`}
                    >
                      {line || ' '}
                    </span>
                  );
                })}
              </code>
            </pre>
            <figcaption className="mt-6 text-[15px] text-white/75 lg:pl-4">
              Trimmed from{' '}
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4"
              >
                src/credit.ts
              </a>{' '}
              in{' '}
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4"
              >
                my Paystack wallet teardown
              </a>
            </figcaption>
          </figure>

          <ul className="space-y-9">
            {NOTES.map((note, i) => (
              <li key={note.title}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="w-full text-left"
                >
                  <span
                    className={`block font-display text-[clamp(1.7rem,2.5vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.03em] transition-colors duration-200 ${
                      i === active ? 'text-gold' : 'text-white'
                    }`}
                  >
                    {note.title}
                  </span>
                  <span className="mt-3 block max-w-[44ch] text-[16px] leading-[1.65] text-white/80">
                    {note.body}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Code;
