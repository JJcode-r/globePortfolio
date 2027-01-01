import { SERVICES } from '../../content/site';

const Capabilities = () => (
  <section id="services" className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
    <h2 className="text-[clamp(2.2rem,4.4vw,3.5rem)] font-semibold tracking-[-0.03em]">
      What you can hand me
    </h2>
    <div className="mt-12 border-b border-neutral-900/10">
      {SERVICES.map((service) => (
        <div
          key={service.title}
          className="grid gap-x-12 gap-y-3 border-t border-neutral-900/10 py-8 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)]"
        >
          <h3 className="text-[1.5rem] font-semibold tracking-[-0.02em]">{service.title}</h3>
          <p className="text-[16px] leading-[1.7] text-neutral-700">{service.body}</p>
          <p className="text-[14px] leading-[1.75] text-neutral-600">{service.tools.join(', ')}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Capabilities;
