import {
  ShieldCheckIcon,
  SparklesIcon,
  SunIcon,
  CheckCircleIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";
import {
  clinic,
  hoursNote,
  serviceGroups,
  faqs,
  heroImage,
  operatoryImage,
} from "@/lib/content";
import { BookForm } from "@/components/BookForm";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/Stats";

const GROUP_ICONS = [
  SparklesIcon,
  SunIcon,
  ShieldCheckIcon,
  HeartIcon,
];

/** The marquee arch — the Broadway motif. A single arch, like a theatre
    proscenium, in gold. */
function ArchMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 22"
      fill="none"
      className={`arch-small ${className ?? ""}`}
      aria-hidden="true"
    >
      <path
        d="M 2 20 Q 22 2 42 20"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArchDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 60"
      fill="none"
      className={`block h-auto w-full ${className ?? ""}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M 0 52 Q 600 4 1200 52"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SectionHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <ArchMark className="mb-4 text-gold" />
      <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  const featured = serviceGroups.filter((g) => g.image);
  const rest = serviceGroups.filter((g) => !g.image);

  return (
    <div id="top">
      {/* ---------- HERO (photo-led) ---------- */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-navy-50 via-ice to-mist"
        aria-labelledby="hero-heading"
      >
        <div className="container-responsive py-10 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <p className="inline-flex animate-hero items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-navy-800 shadow-sm">
                <AcademicCapIcon className="h-5 w-5 text-navy-700" aria-hidden="true" />
                Prof. Dr. Asma Shafique · BDS, FCPS · 16 years
              </p>
              <h1
                id="hero-heading"
                className="mt-5 animate-hero animate-hero-delay-1 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]"
              >
                Your smile, in a professor&apos;s hands.
              </h1>
              <div className="mt-5 animate-hero-photo animate-hero-delay-2 md:hidden">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  className="h-auto w-full rounded-b-2xl rounded-t-[999px] shadow-xl"
                />
              </div>
              <p className="mt-5 animate-hero animate-hero-delay-2 max-w-prose text-lg leading-relaxed text-muted">
                Broadway Dentistry in Gulberg II, Lahore — general and
                cosmetic dentistry, braces and Invisalign, and root canal
                treatment from Prof. Dr. Asma Shafique, a PMDC-verified
                professor with 16 years of experience.
              </p>
              <div className="mt-7 flex animate-hero animate-hero-delay-3 flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white shadow-lg shadow-accent/30 transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-xl"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp to book
                </a>
                <a
                  href={`tel:${clinic.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-navy-800 px-7 py-3 font-bold text-navy-800 transition duration-300 hover:-translate-y-0.5 hover:bg-navy-50"
                >
                  <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  Call {clinic.phoneDisplay}
                </a>
              </div>
              <div className="mt-8 flex animate-hero animate-hero-delay-4 flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted">
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  16 years of experience
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  Seen by the professor herself
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  WhatsApp to book, no waiting
                </span>
              </div>
            </div>
            <div className="relative hidden animate-hero-photo animate-hero-delay-2 md:block">
              <div className="overflow-hidden rounded-b-2xl rounded-t-[999px] shadow-2xl">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  className="h-[480px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
                <p className="text-lg font-extrabold text-ink">
                  Prof. Dr. Asma Shafique
                </p>
                <p className="text-sm text-muted">
                  BDS, FCPS · PMDC-verified · 16 years
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Arch divider strip — the Broadway motif, under the hero. */}
        <div className="text-gold">
          <div className="container-responsive pb-4">
            <ArchDivider />
          </div>
        </div>
      </section>

      {/* ---------- STATS — animated counters, verified numbers only ---------- */}
      <Stats />

      {/* ---------- MEET THE DOCTOR ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="doctor-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Meet the doctor"
              intro="One doctor, one standard. Prof. Dr. Asma Shafique looks after every patient at Broadway Dentistry herself — from the first check-up to the final result."
            />
          </Reveal>
          <div className="mt-10 max-w-2xl">
            <Reveal variant="left">
              <article className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-navy-800 font-display text-2xl font-bold text-white">
                  {clinic.doctors.lead.initials}
                </span>
                <h3 id="doctor-heading" className="mt-5 font-display text-2xl font-bold text-ink">
                  {clinic.doctors.lead.name}
                </h3>
                <p className="mt-1 font-semibold text-navy-700">{clinic.doctors.lead.title}</p>
                <p className="mt-3 text-lg leading-relaxed text-muted">{clinic.doctors.lead.bio}</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="scroll-mt-24 border-t border-navy-100 bg-navy-50/60 py-16 md:py-24" aria-labelledby="services-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Braces, whitening, root canals — all in one clinic"
              intro="From a simple cleaning to a full smile plan — the treatments patients here actually come in for, done by a doctor with 16 years behind her."
            />
          </Reveal>

          {/* Featured services — photo-topped cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {featured.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 2) as 0 | 1}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="overflow-hidden">
                      <img
                        src={group.image}
                        alt={group.imageAlt ?? ""}
                        width={1600}
                        height={1067}
                        loading="lazy"
                        className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">{group.blurb}</p>
                      <ul className="mt-4 space-y-1.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                            <CheckCircleIcon
                              className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={clinic.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex min-h-11 items-center font-bold text-navy-800 underline-offset-4 hover:underline"
                      >
                        WhatsApp to book
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Remaining services — compact cards */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {rest.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 2) as 0 | 1}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{group.blurb}</p>
                    <ul className="mt-4 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                          <CheckCircleIcon
                            className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- WHY US (dark band) ---------- */}
      <section id="why" className="scroll-mt-24 bg-navy-900 py-16 md:py-24" aria-labelledby="why-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal variant="left">
            <div>
              <ArchMark className="mb-4 text-gold" />
              <h2 id="why-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                A professor&apos;s eye on every case.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-navy-100">
                Broadway Dentistry is led by a professor of dentistry — not a
                chain, not a rotating team. One doctor, 16 years of
                experience, and a clinic in the heart of Gulberg II.
              </p>
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp to book
              </a>
              <div className="mt-8 overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={operatoryImage.src}
                  alt={operatoryImage.alt}
                  width={1600}
                  height={1067}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
          <ul className="space-y-5">
              {[
                {
                  title: "Seen by the professor herself",
                  body: "Prof. Dr. Asma Shafique — BDS, FCPS, PMDC-verified — looks after every patient herself. You are not handed down a chain of juniors.",
                },
                {
                  title: "16 years of experience",
                  body: "Sixteen years of dentistry behind every diagnosis and every plan — from a routine cleaning to braces and root canals.",
                },
                {
                  title: "Clear prices before we begin",
                  body: "Call or WhatsApp, tell us what you need, and we will give you a clear price before you book. No surprises at the desk.",
                },
                {
                  title: "In the heart of Gulberg II",
                  body: "5-S, Mushtaq Ahmed Gurmani Road, Block S — easy to find, six days a week. WhatsApp us and we will find a time that suits you.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                  <li className="flex gap-4">
                    <CheckCircleIcon
                      className="mt-1 h-6 w-6 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-white">{item.title}</p>
                      <p className="mt-1 leading-relaxed text-navy-100">{item.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
        </div>
      </section>

      {/* ---------- FEES ---------- */}
      <section id="fees" className="scroll-mt-24 border-t border-navy-100 bg-navy-50/60 py-16 md:py-24" aria-labelledby="fees-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="Fees, explained plainly"
                intro="No hidden charges, no surprises at the desk. We will tell you your price before any work begins."
              />
            </Reveal>
            <p className="mt-5 leading-relaxed text-muted">
              Every mouth is different, so there is no one price list that
              fits everyone. Call or WhatsApp us, tell us what you need, and
              we will give you a clear price before you book.
            </p>
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy-800 px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-navy-900"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
              Ask about fees — {clinic.phoneDisplay}
            </a>
          </div>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">Before any work starts, we tell you</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "What it will cost — in full, before we begin",
                  "How many visits it will take",
                  "What to expect during and after treatment",
                  "What you can do at home to keep it fixed",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                For longer treatments like braces, ask us about paying in
                stages when you book.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- NEW PATIENTS ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="new-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="New here? Your first visit, step by step"
                intro="Three simple steps — and you will know exactly what to expect before you walk in."
              />
            </Reveal>
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: "WhatsApp or call",
                  body: "Tell us what you need — a cleaning, a toothache, braces, or just a check-up. We will offer you the nearest times.",
                },
                {
                  title: "We confirm your time",
                  body: "We call you back to confirm, and tell you what to bring and what it will cost.",
                },
                {
                  title: "First visit: exam, X-rays, plan",
                  body: "A cleaning and exam, X-rays if needed, and a plain-English plan for anything we find — explained before anything is done.",
                },
              ].map((step, i) => (
                <Reveal key={step.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-lg font-extrabold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{step.title}</p>
                      <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">What to bring</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Your photo ID",
                  "A list of medicines you take",
                  "Your last dental X-rays, if you have them",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                First time at the dentist in a while? Tell us when you book —
                the team is used to nervous patients, and takes it slowly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- BOOK ---------- */}
      <section id="book" className="scroll-mt-24 border-y border-navy-100 bg-navy-50 py-16 md:py-24" aria-labelledby="book-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Book a visit"
                  intro="Fill in the form and it lands directly in the clinic's WhatsApp — no waiting for a call-back, no email queue. Prefer to talk now? WhatsApp or call us directly."
                />
              </Reveal>
              <p className="mt-6 flex items-center gap-3 text-lg font-bold text-navy-800">
                <ChatBubbleLeftRightIcon className="h-6 w-6" aria-hidden="true" />
                <a href={clinic.whatsappUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                  WhatsApp {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-center gap-3 text-lg font-bold text-navy-800">
                <PhoneIcon className="h-6 w-6" aria-hidden="true" />
                <a href={`tel:${clinic.phoneTel}`} className="underline-offset-4 hover:underline">
                  {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {hoursNote}
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {clinic.address}
              </p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <BookForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="container-responsive max-w-3xl">
          <Reveal>
            <SectionHeading
              title="Questions patients ask"
              intro="Answers from the practice's public information. Anything else — call or WhatsApp and ask."
            />
          </Reveal>
          <div className="mt-8">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) as 0 | 1}>
                <details className="group border-t border-slate-200 py-5 last:border-b">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-2xl font-normal text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-prose leading-relaxed text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VISIT ---------- */}
      <section id="visit" className="scroll-mt-24 border-t border-slate-200 py-16 md:py-24" aria-labelledby="visit-heading">
        <div className="container-responsive grid gap-10 md:grid-cols-2">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Visit us"
                  intro="5-S, Mushtaq Ahmed Gurmani Road, Block S, Gulberg II, Lahore."
                />
              </Reveal>
              <dl className="mt-8 space-y-4">
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Monday – Friday</dt>
                  <dd className="text-right text-muted">12:30 – 8:00 PM</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Saturday</dt>
                  <dd className="text-right text-muted">12:30 – 6:30 PM</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Sunday</dt>
                  <dd className="text-right text-muted">Closed</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Phone / WhatsApp</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{clinic.phoneDisplay}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Landline</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{clinic.landlineDisplay}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Instagram</dt>
                  <dd className="text-right text-muted">
                    <a
                      href={clinic.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-navy-800 underline-offset-4 hover:underline"
                    >
                      {clinic.instagramHandle}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl bg-navy-800 p-6 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8">
              <h3 className="font-display text-xl font-bold">Getting here</h3>
              <p className="mt-3 leading-relaxed text-navy-100">
                {clinic.address}. On Mushtaq Ahmed Gurmani Road in Block S,
                Gulberg II — ask anyone in Gulberg and they will point you
                here.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-navy-900 transition-colors hover:bg-navy-50"
                >
                  <MapPinIcon className="h-5 w-5" aria-hidden="true" />
                  Get directions
                </a>
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
              <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-navy-100">
                <HeartIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                WhatsApp {clinic.phoneDisplay} — the fastest way to reach us.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="bg-navy-900 py-16 md:py-20" aria-labelledby="closing-heading">
        <div className="text-gold">
          <div className="container-responsive pb-10">
            <ArchDivider />
          </div>
        </div>
        <Reveal>
          <div className="container-responsive max-w-3xl text-center md:text-left">
            <h2 id="closing-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready for a healthier smile? WhatsApp us.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy-100 md:mx-0">
              WhatsApp us and we will find a time that suits you. Tell us what
              you need — braces, whitening, a root canal, or just a
              check-up — and we will take it from there.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-start">
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp {clinic.phoneDisplay}
              </a>
              <a
                href="#book"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/60 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                Request an appointment
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
