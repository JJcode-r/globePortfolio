import { ABOUT, SERVICES } from '../../content/site';

const About = () => (
  <section
    id="about"
    className="mx-auto flex max-w-[1440px] flex-col justify-center px-5 py-24 text-ink sm:px-10 lg:min-h-svh lg:py-32"
  >
    <h2 className="max-w-[22ch] text-[clamp(2.1rem,4.7vw,4.6rem)] [text-wrap:pretty]">{ABOUT}</h2>

    <ul className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
      {SERVICES.map((service) => (
        <li key={service.title}>
          <h3 className="text-[1.3125rem]">{service.title}</h3>
          <p className="mt-2 max-w-[30ch] text-[16px] leading-[1.55] text-ink/75">{service.line}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default About;
