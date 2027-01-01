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
  `mt-2 w-full rounded-[10px] border bg-room/60 px-4 py-3 text-[16px] outline-none transition-colors focus:border-lamp ${
    invalid ? 'border-red-400' : 'border-paper/25'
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
      <p id={`${id}-error`} className="mt-1.5 text-[14px] text-red-300">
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
    <section id="contact" className="relative bg-[radial-gradient(70%_60%_at_72%_0%,rgb(255_191_134/0.17),transparent)]">
      <div className="mx-auto grid max-w-[1440px] gap-x-20 gap-y-12 px-5 py-24 sm:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:py-36">
        <div className="flex flex-col">
          <h2 className="max-w-[12ch] text-[clamp(2.4rem,4.6vw,4.5rem)] leading-[1.02]">
            {hiring ? 'Tell me about the role' : 'Tell me what you want built'}
          </h2>
          <p className="mt-6 max-w-[40ch] text-[1.0625rem] leading-[1.7] text-paper/75">
            I read every message myself and reply within a day or two.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="link mt-10 w-fit text-[clamp(1.2rem,1.9vw,1.75rem)] font-medium tracking-[-0.025em] lg:mt-auto"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        {status === 'sent' ? (
          <div role="status">
            <p className="text-[1.75rem] font-medium tracking-[-0.03em]">
              Sent. Thank you.
            </p>
            <p className="mt-3 text-[1.0625rem]">
              You'll hear from me within a day or two.
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="btn mt-7 border border-paper/30 hover:border-paper"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid content-start gap-6">
            <div
              role="group"
              aria-label="What is this about?"
              className="grid grid-cols-2 rounded-[12px] bg-paper/[0.07] p-1"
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
                  className={`pressable rounded-[9px] py-2.5 text-[15px] font-semibold ${
                    audience === value ? 'bg-paper text-room' : 'text-paper/75 hover:text-paper'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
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
                    <option value="">Choose one</option>
                    {PROJECT_TYPES.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                )}
              </Labelled>
              <Labelled id="detail" label={hiring ? 'Role' : 'Budget'} error={errors.detail}>
                {hiring ? (
                  <input {...field('detail')} />
                ) : (
                  <select {...field('detail')}>
                    <option value="">Choose one</option>
                    {BUDGETS.map((option) => (
                      <option key={option}>{option}</option>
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
              <textarea {...field('message')} rows={5} />
            </Labelled>

            {status === 'failed' && (
              <p role="alert" className="text-[15px] text-red-300">
                That didn't send. Try again, or email me directly.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn gap-2 bg-paper px-8 text-room hover:bg-white justify-self-start disabled:opacity-60"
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
