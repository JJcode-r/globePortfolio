import { useState } from 'react';
import { CODE, NOTES, REPO_URL, SOURCE_URL } from '../../content/excerpt';

const Code = () => {
  const [active, setActive] = useState(0);
  const [from, to] = NOTES[active].lines;

  return (
    <section id="code" className="mx-auto max-w-[1440px] px-5 py-24 text-ink sm:px-10 lg:py-36">
      <div>
        <h2 className="max-w-[18ch] text-[clamp(2rem,3.6vw,3.5rem)]">
          This is what stops a wallet being credited twice
        </h2>

        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <figure className="min-w-0">
            <pre
              tabIndex={0}
              aria-label="Wallet credit code"
              className="-mx-5 overflow-x-auto bg-room py-4 font-mono text-[13px] leading-[1.95] sm:-mx-10 lg:mx-0 lg:rounded-[12px] lg:text-[15px]"
            >
              <code className="block w-max min-w-full">
                {CODE.map((line, i) => {
                  const on = i >= from && i <= to;
                  return (
                    <span
                      key={i}
                      className={`block px-5 transition-[background-color,color] duration-200 sm:px-10 lg:px-4 ${
                        on ? 'bg-accent/8 text-accent' : 'text-ink/65'
                      }`}
                    >
                      {line || ' '}
                    </span>
                  );
                })}
              </code>
            </pre>
            <figcaption className="mt-6 text-[15px] text-ink/75 lg:pl-4">
              Trimmed from{' '}
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link text-ink"
              >
                src/credit.ts
              </a>{' '}
              in{' '}
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link text-ink"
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
                    className={`block text-[1.375rem] font-medium leading-[1.25] tracking-[-0.02em] transition-colors duration-200 ${
                      i === active ? 'text-accent' : 'text-ink'
                    }`}
                  >
                    {note.title}
                  </span>
                  <span className="mt-2 block max-w-[40ch] text-[16px] leading-[1.65] text-ink/75">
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
