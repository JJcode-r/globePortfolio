import { ABOUT, SERVICES } from '../../content/site';

const About = () => (
  <section
    id="about"
    className="mx-auto max-w-[1440px] px-5 py-24 text-ink sm:px-10 lg:py-36"
  >
    <h2 className="max-w-[25ch] text-[clamp(2rem,3.6vw,3.5rem)] [text-wrap:pretty]">
      {ABOUT.lead}
    </h2>

    <div className="mt-14 grid gap-x-16 gap-y-16 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="max-w-[52ch] space-y-5 text-[1.0625rem] leading-[1.7] text-ink/75">
        {ABOUT.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div>
        <h3 className="text-[1.75rem]">What you can hand me</h3>
        <dl className="mt-7 grid gap-x-12 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <div key={service.title} className="border-t border-ink/15 py-7">
              <dt className="text-[1.1875rem] font-semibold tracking-[-0.015em]">
                {service.title}
              </dt>
              <dd className="mt-2.5 text-[16px] leading-[1.65] text-ink/75">
                {service.body}
                <span className="mt-2.5 block font-mono text-[13px] leading-[1.7] text-ink/70">
                  {service.tools.join(', ')}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;
