import { TESTIMONIALS } from '../../content/site';

const Praise = () => {
  const [lead, ...rest] = TESTIMONIALS;

  return (
    <section
      aria-label="What clients say"
      className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 lg:py-36"
    >
      <figure>
        <blockquote className="max-w-[27ch] text-[clamp(1.9rem,4vw,3.9rem)] font-medium leading-[1.12] tracking-[-0.035em] [font-stretch:112%] [text-wrap:pretty]">
          “{lead.quote}”
        </blockquote>
        <figcaption className="mt-8 text-[16px]">
          <span className="text-lamp">{lead.name}</span>
          <span className="block text-paper/70">{lead.role}</span>
        </figcaption>
      </figure>

      <div className="mt-20 grid gap-x-16 gap-y-14 md:grid-cols-2 lg:mt-28 lg:ml-[25%]">
        {rest.map((item) => (
          <figure key={item.name}>
            <blockquote className="max-w-[32ch] text-[1.375rem] font-medium leading-[1.4] tracking-[-0.015em]">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-5 text-[16px]">
              <span className="text-lamp">{item.name}</span>
              <span className="block text-paper/70">{item.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Praise;
