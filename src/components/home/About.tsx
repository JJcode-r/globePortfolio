import { ABOUT } from '../../content/site';

const About = () => (
  <section id="about" className="mx-auto max-w-6xl px-6 pb-20 lg:pb-28">
    <div className="grid gap-x-16 gap-y-10 border-t border-neutral-900/10 pt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:pt-20">
      <h2 className="text-[clamp(1.8rem,3.5vw,2.75rem)] font-semibold leading-[1.18] tracking-[-0.025em]">
        {ABOUT.lead}
      </h2>
      <div className="space-y-5 text-[1.0625rem] leading-[1.75] text-neutral-700">
        {ABOUT.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  </section>
);

export default About;
