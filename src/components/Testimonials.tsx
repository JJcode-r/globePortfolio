import { Quote } from 'lucide-react';
import React from 'react';
import CtaPanel from './CtaPanel';

// Only publish quotes a named client actually gave. With more than one,
// bring back a list or carousel.
const TESTIMONIAL = {
  quote:
    'Globe created a stunning, functional site for my wellness and sales business. I couldn’t be happier with the results and how well it converts!',
  author: 'Thrive by T',
  project: 'ThriveWithT',
  avatarUrl:
    'https://ui-avatars.com/api/?name=Thrive+T&background=ca8a04&color=fff&size=128',
};

const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative flex flex-col items-center overflow-hidden px-6 py-16 sm:py-20 lg:py-24 text-white"
    >
      {/* Stars background */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white opacity-70"
            style={{
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite alternate`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white">
          From a Client
        </h2>

        <figure className="relative mt-14 max-w-2xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl sm:p-10">
          <Quote className="h-8 w-8 text-yellow-400/30" aria-hidden="true" />
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
            <img
              src={TESTIMONIAL.avatarUrl}
              alt=""
              aria-hidden="true"
              className="h-12 w-12 flex-shrink-0 rounded-full object-cover ring-2 ring-yellow-400/40"
            />
            <div>
              <blockquote className="text-lg sm:text-xl leading-relaxed text-white">
                {TESTIMONIAL.quote}
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-yellow-400">{TESTIMONIAL.author}</span>
                <span className="text-white/35"> · </span>
                <span className="text-white/55">{TESTIMONIAL.project}</span>
              </figcaption>
            </div>
          </div>
        </figure>

        <div className="mt-16">
          <CtaPanel variant="blend" />
        </div>
      </div>

      <style>{`
        @keyframes twinkle {
          from { opacity: 0.4; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
