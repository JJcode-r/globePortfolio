import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { CODE, NOTES, REPO_URL, SOURCE_URL } from '../../content/excerpt';

const Code = () => {
  const [active, setActive] = useState(0);
  const [from, to] = NOTES[active].lines;

  return (
    <section id="code" className="border-y border-neutral-900/10 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <h2 className="max-w-[18ch] text-[clamp(2.2rem,4.4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          Don't take my word for it, read the code
        </h2>

        <div className="mt-12 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <figure className="min-w-0 overflow-hidden rounded-xl bg-night">
            <pre
              tabIndex={0}
              aria-label="Wallet credit code"
              className="overflow-x-auto py-6 font-mono text-[13px] leading-[1.8] text-white"
            >
              <code className="block w-max min-w-full">
                {CODE.map((line, i) => {
                  const on = i >= from && i <= to;
                  return (
                    <span
                      key={i}
                      className={`block border-l-[3px] px-6 transition-[opacity,background-color,border-color] duration-200 ${
                        on ? 'border-gold bg-white/[0.07]' : 'border-transparent opacity-55'
                      }`}
                    >
                      {line || ' '}
                    </span>
                  );
                })}
              </code>
            </pre>
            <figcaption className="border-t border-white/10 px-6 py-4 text-[14px] text-white/70">
              Trimmed from{' '}
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                src/credit.ts
              </a>
            </figcaption>
          </figure>

          <div>
            <ul>
              {NOTES.map((note, i) => (
                <li key={note.title} className="border-t border-neutral-900/10 first:border-t-0">
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`w-full py-5 text-left transition-opacity duration-200 ${
                      i === active ? '' : 'opacity-65 hover:opacity-100'
                    } ${i === 0 ? 'lg:pt-0' : ''}`}
                  >
                    <span className="block font-display text-[1.3rem] font-semibold tracking-[-0.015em]">
                      {note.title}
                    </span>
                    <span className="mt-2 block text-[15px] leading-[1.65] text-neutral-700">
                      {note.body}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable mt-5 inline-flex items-center gap-2 rounded-full border border-neutral-900/20 px-6 py-3 text-[15px] font-medium text-neutral-800 hover:border-neutral-900/50"
            >
              Open the repo on GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Code;
