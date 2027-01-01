import { ArrowRight } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { CONTACT_EMAIL } from '../../content/site';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xjkpldkz';
const PROJECT_TYPES = ['Website', 'Web app', 'Full platform', 'Not sure yet'];
const BUDGETS = ['Under $2k', '$2k to $7k', '$7k to $20k', '$20k or more', "Let's discuss"];

export type Audience = 'employer' | 'freelance';
type Field = 'fullName' | 'email' | 'context' | 'detail' | 'message';
type Values = Record<Field, string>;

const EMPTY: Values = { fullName: '', email: '', context: '', detail: '', message: '' };

const validate = (values: Values, audience: Audience) => {
  const hiring = audience === 'employer';
  const errors: Partial<Values> = {};
  if (!values.fullName.trim()) errors.fullName = 'Enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = 'Enter a valid email.';
  if (!values.context.trim())
    errors.context = hiring ? 'Enter your company name.' : 'Pick a project type.';
  if (!values.detail.trim()) errors.detail = hiring ? 'Enter the role.' : 'Pick a budget range.';
  if (!values.message.trim()) errors.message = 'Tell me a little about it.';
  return errors;
};

const inputClass = (invalid: boolean) =>
  `w-full border-b-2 bg-transparent py-2.5 text-[1.25rem] outline-none transition-colors focus:bg-white/40 ${
    invalid ? 'border-red-800' : 'border-neutral-950'
  }`;

const Labelled = ({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) => (
  <div>
    <label htmlFor={id} className="block text-[15px] font-semibold">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-1.5 text-[14px] font-medium text-red-800">
        {error}
      </p>
    )}
  </div>
);

const Contact = ({
  audience,
  onAudienceChange,
}: {
  audience: Audience;
  onAudienceChange: (audience: Audience) => void;
}) => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const hiring = audience === 'employer';

  const switchAudience = (next: Audience) => {
    if (next === audience) return;
    onAudienceChange(next);
    setValues((v) => ({ ...v, context: '', detail: '' }));
    setErrors({});
  };

  const field = (name: Field) => ({
    id: name,
    name,
    value: values[name],
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: inputClass(Boolean(errors[name])),
    onChange: (e: { target: { value: string } }) =>
      setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values, audience);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus('sending');
    const { fullName, email, context, detail, message } = values;
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          audience,
          fullName,
          email,
          ...(hiring
            ? { company: context, role: detail }
            : { projectType: context, budget: detail }),
          message,
        }),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      setStatus('sent');
      setValues(EMPTY);
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  return (
    <section id="contact" className="relative bg-gold text-neutral-950">
      <div className="mx-auto grid max-w-[1400px] gap-x-20 gap-y-12 px-5 py-20 sm:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:py-28">
        <div>
          <h2 aria-label="Let's talk money"
            className="text-[clamp(4rem,10vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.05em]"
          >
            <span aria-hidden="true">
              Let's talk{' '}
              <span className="whitespace-nowrap">
                m
                <span className="coin-slot relative bg-neutral-950">
                  <span className="absolute inset-0 grid place-items-center font-sans text-[0.3em] leading-none tracking-normal text-gold">
                    ₦
                  </span>
                </span>
                ney.
              </span>
            </span>
          </h2>
          <p className="mt-6 max-w-[40ch] text-[1.0625rem] leading-[1.7]">
            I read every message myself and reply within a day or two. If you'd rather use email,
            write to{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold underline decoration-2 underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>

        {status === 'sent' ? (
          <div role="status">
            <p className="font-display text-[1.9rem] font-semibold tracking-[-0.02em]">
              Sent. Thank you.
            </p>
            <p className="mt-3 text-[1.0625rem]">
              You'll hear from me within a day or two.
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="pressable mt-7 rounded-full border-2 border-neutral-950 px-6 py-3 text-[15px] font-semibold hover:bg-neutral-950 hover:text-white"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid content-start gap-8">
            <div
              role="group"
              aria-label="What is this about?"
              className="grid grid-cols-2 rounded-full border-2 border-neutral-950 p-1"
            >
              {(
                [
                  ['employer', "I'm hiring"],
                  ['freelance', 'I have a project'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={audience === value}
                  onClick={() => switchAudience(value)}
                  className={`pressable rounded-full py-2.5 text-[15px] font-semibold ${
                    audience === value ? 'bg-neutral-950 text-white' : 'hover:bg-neutral-950/10'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              <Labelled id="fullName" label="Your name" error={errors.fullName}>
                <input {...field('fullName')} autoComplete="name" />
              </Labelled>
              <Labelled id="email" label="Email" error={errors.email}>
                <input {...field('email')} type="email" autoComplete="email" />
              </Labelled>
              <Labelled
                id="context"
                label={hiring ? 'Company' : 'Project type'}
                error={errors.context}
              >
                {hiring ? (
                  <input {...field('context')} autoComplete="organization" />
                ) : (
                  <select {...field('context')}>
                    <option value="">
                      Choose one
                    </option>
                    {PROJECT_TYPES.map((option) => (
                      <option key={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                )}
              </Labelled>
              <Labelled id="detail" label={hiring ? 'Role' : 'Budget'} error={errors.detail}>
                {hiring ? (
                  <input {...field('detail')} />
                ) : (
                  <select {...field('detail')}>
                    <option value="">
                      Choose one
                    </option>
                    {BUDGETS.map((option) => (
                      <option key={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                )}
              </Labelled>
            </div>

            <Labelled
              id="message"
              label={hiring ? 'What would this role own?' : 'What do you want built or fixed?'}
              error={errors.message}
            >
              <textarea {...field('message')} rows={3} />
            </Labelled>

            {status === 'failed' && (
              <p role="alert" className="text-[15px] font-semibold text-red-800">
                That didn't send. Try again, or email me directly.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="pressable inline-flex items-center justify-center gap-2 justify-self-start rounded-full bg-neutral-950 px-8 py-4 text-[16px] font-semibold text-white hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending' : 'Send message'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
