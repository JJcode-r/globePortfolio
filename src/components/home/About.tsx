import { ABOUT, SERVICES } from '../../content/site';
import type { Framing } from './figure';
import StudioPortrait, { type Light } from './StudioPortrait';

const MOONLIGHT: Light = { key: [0.62, 0.78, 1], rim: [0.5, 0.62, 1] };

const framing: Framing = (width, height) => ({
  x: width * 0.5,
  y: height * 0.3,
  height: Math.max(height * 2.1, width * 2.3),
});

const About = () => (
  <section id="about" className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
    <div className="relative">
      <StudioPortrait
        framing={framing}
        light={MOONLIGHT}
        side={-1}
        className="relative aspect-[4/5] mix-blend-lighten [mask-image:linear-gradient(to_top,transparent,#000_28%,#000_88%,transparent)] lg:sticky lg:top-0 lg:aspect-auto lg:h-svh lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_left,transparent,#000_26%),linear-gradient(to_top,transparent,#000_24%,#000_88%,transparent)]"
      />
    </div>

    <div className="px-5 py-20 sm:px-10 lg:py-36 lg:pl-16">
      <h2 className="text-[clamp(1.75rem,2.7vw,2.6rem)] leading-[1.16] [text-wrap:pretty]">
        {ABOUT.lead}
      </h2>
      <div className="mt-8 max-w-[58ch] space-y-5 text-[1.0625rem] leading-[1.7] text-paper/75">
        {ABOUT.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h3 className="mt-20 text-[1.75rem]">What you can hand me</h3>
      <dl className="mt-7">
        {SERVICES.map((service) => (
          <div key={service.title} className="border-t border-paper/15 py-7">
            <dt className="text-[1.1875rem] font-semibold tracking-[-0.015em]">{service.title}</dt>
            <dd className="mt-2.5 max-w-[58ch] text-[16px] leading-[1.65] text-paper/75">
              {service.body}
              <span className="mt-2.5 block font-mono text-[13px] leading-[1.7] text-paper/65">
                {service.tools.join(', ')}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
