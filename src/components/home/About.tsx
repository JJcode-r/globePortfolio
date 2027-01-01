import { ABOUT, SERVICES } from '../../content/site';

const PORTRAIT = 'https://pub-b5a150bb321345d8b75dc53ad13f4d10.r2.dev/portfolioHero2.webp';

const About = () => (
  <section id="about" className="grid lg:grid-cols-2">
    <div className="bg-[#2b2f33]">
      <div className="aspect-[4/5] overflow-hidden lg:sticky lg:top-[68px] lg:aspect-auto lg:h-[calc(100dvh-68px)]">
        <img
          src={PORTRAIT}
          alt="Joshua Igburu"
          width={1120}
          height={1404}
          loading="lazy"
          className="h-full w-full origin-[50%_8%] scale-[1.25] object-cover object-top"
        />
      </div>
    </div>

    <div className="px-5 py-16 sm:px-10 lg:max-w-[700px] lg:px-14 lg:py-24">
      <h2 className="text-[clamp(2rem,3.5vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.035em] [text-wrap:pretty]">
        {ABOUT.lead}
      </h2>
      <div className="mt-8 space-y-5 text-[1.0625rem] leading-[1.7] text-neutral-800">
        {ABOUT.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h3 className="mt-14 text-[1.5rem] font-semibold tracking-[-0.02em]">What you can hand me</h3>
      <dl className="mt-5">
        {SERVICES.map((service) => (
          <div key={service.title} className="border-t border-neutral-950 py-5">
            <dt className="text-[17px] font-semibold">{service.title}</dt>
            <dd className="mt-1.5 text-[16px] leading-[1.6] text-neutral-800">
              {service.body}{' '}
              <span className="text-neutral-600">{service.tools.join(', ')}.</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
