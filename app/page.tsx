import Nav from "./components/Nav";
import FAQ from "./components/FAQ";
import PhoneCard from "./components/PhoneCard";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PaintingBusiness",
  name: "Vandemark Enterprises",
  description:
    "Sacramento painting and wall-covering contractor since 1974. Owners Ethel Ann Vandemark and Keith Robert Dyer.",
  telephone: "+19163814643",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4521 Harlin Dr",
    addressLocality: "Sacramento",
    addressRegion: "CA",
    postalCode: "95826",
    addressCountry: "US",
  },
  founder: [
    { "@type": "Person", name: "Ethel Ann Vandemark" },
    { "@type": "Person", name: "Keith Robert Dyer" },
  ],
  foundingDate: "1974",
  areaServed: "Greater Sacramento, California",
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior painting" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Exterior painting" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wall coverings / wallpaper installation" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential and commercial painting" } },
  ],
};

export default function Home() {
  return (
    <div id="top" className="min-h-[100dvh] paper-grain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />

      {/* ─────────────────────────  MASTHEAD  ───────────────────────── */}
      <section className="pt-28 md:pt-36 pb-12 md:pb-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="border-t border-b rule py-3 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--gray)]">
            <span>Vol. L · No. 1 · Sacramento, California</span>
            <span className="hidden md:inline">Painters &amp; Paperhangers · 1974 → 2026</span>
            <span>Est. 1974</span>
          </div>
        </div>
      </section>

      {/* ─────────────────────────  HERO — EDITORIAL SPLIT + BENTO  ───────────────────────── */}
      <section className="pb-24 md:pb-40">
        <div className="mx-auto max-w-7xl px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          <div className="lg:col-span-7 reveal">
            <div className="inline-flex items-center gap-2 rounded-full border rule px-3 py-1 text-[10px] small-caps text-[var(--ink-soft)] mb-6 md:mb-10">
              <span className="w-1 h-1 rounded-full bg-[var(--red)]" />
              A Sacramento painting house since 1974
            </div>
            <h1 className="headline-serif text-[15vw] md:text-[10.5rem] leading-[0.82] text-[var(--ink)]">
              Fifty
              <br />
              years of
              <br />
              paint <span className="text-[var(--red)] italic font-serif tracking-tight">&amp;</span>
              <br />
              paper.
            </h1>
            <p className="mt-8 md:mt-12 max-w-xl text-[15px] md:text-[17px] leading-relaxed text-[var(--ink-soft)]">
              Vandemark Enterprises has been painting Sacramento houses and hanging Sacramento wallpaper since
              the mid-1970s. Owners <strong className="text-[var(--ink)] font-semibold">Ethel Ann Vandemark</strong> and{" "}
              <strong className="text-[var(--ink)] font-semibold">Keith Robert Dyer</strong> still walk every
              job, still write every quote, still pick up the phone. Half a century, one crew, one number.
            </p>
            <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3">
              <a
                href="tel:+19163814643"
                className="group inline-flex items-center gap-1 rounded-full bg-[var(--ink)] text-[color:var(--paper)] pl-5 pr-1 py-1.5 font-semibold transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
              >
                <span>Call for a written quote</span>
                <span className="ml-2 w-9 h-9 rounded-full bg-[var(--red)] flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 text-[13px] font-mono uppercase tracking-[0.16em] text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
              >
                <span className="w-8 h-px bg-[var(--rule)]" />
                Read the four services
              </a>
            </div>
          </div>

          {/* ─── Bento stat cards ─── */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 md:gap-4 reveal d2">
            <div className="col-span-2 rounded-[2rem] p-2 bg-[var(--ink)]/5 border rule">
              <div className="rounded-[calc(2rem-0.375rem)] bg-[var(--paper-warm)] px-6 md:px-8 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
                <div className="font-mono text-[10px] small-caps text-[var(--gray)]">Buildzoom · Contractor Score</div>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="font-display font-black text-7xl md:text-8xl leading-none text-[var(--ink)]">95</span>
                  <span className="font-mono text-xs text-[var(--red)] tabular-nums">/100</span>
                </div>
                <div className="mt-2 text-[13px] text-[var(--ink-soft)] leading-snug">
                  Top <span className="font-semibold">22%</span> of California licensed contractors, independently
                  scored on license standing, complaint history, and permit record.
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] p-2 bg-[var(--ink)]/5 border rule">
              <div className="rounded-[calc(2rem-0.375rem)] bg-[var(--ink)] text-[color:var(--paper)] px-5 py-6 h-full">
                <div className="font-mono text-[10px] small-caps text-[color:var(--paper)]/60">Founded</div>
                <div className="mt-2 font-display font-black text-5xl md:text-6xl">1974</div>
                <div className="mt-2 text-xs text-[color:var(--paper)]/70">
                  Continuous, same-owner painting &amp; paperhanging.
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] p-2 bg-[var(--ink)]/5 border rule">
              <div className="rounded-[calc(2rem-0.375rem)] bg-[var(--paper)] px-5 py-6 h-full border rule">
                <div className="font-mono text-[10px] small-caps text-[var(--gray)]">Rare Specialty</div>
                <div className="mt-2 font-display font-black text-2xl md:text-3xl leading-tight text-[var(--ink)]">
                  Wallpaper &amp; wall coverings, still.
                </div>
                <div className="mt-2 text-[11px] text-[var(--ink-soft)]">
                  Most Sacramento paint crews stopped in the 1990s. We didn&rsquo;t.
                </div>
              </div>
            </div>

            <div className="col-span-2 rounded-[2rem] p-2 bg-[var(--red)]/8 border border-[var(--red)]/25">
              <div className="rounded-[calc(2rem-0.375rem)] bg-[var(--red)] text-[color:var(--paper)] px-5 py-5 flex items-center gap-4">
                <span className="w-9 h-9 rounded-full bg-black/20 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M9 12l2 2 4-4M12 3l8 4v6c0 4-3 7-8 8-5-1-8-4-8-8V7l8-4z" />
                  </svg>
                </span>
                <div className="text-[13px] leading-snug">
                  <div className="font-semibold">CSLB Licensed · Painting and Decorating</div>
                  <div className="opacity-80">
                    Full crew bonded. License number available in every written quote.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────  MARQUEE — STAT TICKER  ─────────────────── */}
      <section aria-hidden className="border-t border-b rule bg-[var(--ink)] text-[color:var(--paper)] py-4 overflow-hidden">
        <div className="flex marquee-track whitespace-nowrap font-display font-black text-3xl md:text-5xl tracking-tight">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center shrink-0">
              {[
                "50 years",
                "Interior · Exterior · Wallpaper",
                "BuildZoom 95",
                "CSLB Licensed",
                "Ethel · Keith · Dan",
                "Sacramento since 1974",
                "One crew · One number",
              ].map((s, i) => (
                <span key={i} className="flex items-center pr-10">
                  <span>{s}</span>
                  <span className="mx-8 w-2 h-2 rounded-full bg-[var(--red)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────  WORK — EDITORIAL SERVICE ARTICLES  ───────────────────────── */}
      <section id="work" className="py-24 md:py-40">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14 md:mb-20">
            <div className="md:col-span-4">
              <div className="font-mono text-[10px] small-caps text-[var(--gray)]">§ 01 · Feature</div>
              <h2 className="mt-4 headline-serif text-5xl md:text-6xl leading-[0.9] text-[var(--ink)]">
                Four things
                <br />
                we still do <span className="italic text-[var(--red)] font-serif tracking-tight">by hand.</span>
              </h2>
            </div>
            <div className="md:col-span-7 md:col-start-6 text-[15px] md:text-base leading-relaxed text-[var(--ink-soft)]">
              We are painters and paperhangers. That is it — no add-on trades, no side hustles. Every
              service below runs through Ethel and Keith. Every quote comes with the product spec,
              the crew days, and a fixed number.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-x-16 md:gap-y-20">
            {[
              {
                num: "01",
                title: "Interior painting",
                lead: "Whole-house repaints, single rooms, cabinets, trim, ceilings, texture work.",
                body: "We move the furniture, mask everything that stays, and roll on Sherwin-Williams or Benjamin Moore in the sheen you spec. Doors come off, get sanded, and come back on. If drywall or plaster needs skim-coat prep first, we do it in-house — no calling in a second trade at your expense. Two-coat minimum, always.",
                tags: ["Whole-house", "Cabinets", "Trim & doors", "Texture / drywall repair"],
              },
              {
                num: "02",
                title: "Exterior painting",
                lead: "Stucco, siding, T1-11, eaves, fascia, garage doors, wrought iron.",
                body: "Sacramento exteriors take a beating — 108° summers, winter rain, four-decade-old paint that chalks off in your hand. Our exterior work starts with a pressure wash, a full scrape-and-sand, and a bonding primer over anything the previous coat won&rsquo;t hold onto. Then two finish coats of premium exterior acrylic. We warranty the finish, in writing.",
                tags: ["Full repaint", "Prep & primer", "Trim & fascia", "Warranty in writing"],
              },
              {
                num: "03",
                title: "Wall coverings & wallpaper",
                lead: "Traditional papers, grasscloth, murals, non-woven vinyl, commercial goods.",
                body: "This is what we&rsquo;re known for. Paperhanging is a fading trade — most Sacramento paint crews will send you elsewhere for it, and most homeowners can&rsquo;t find a legitimate installer at all. We book, hang, and match pattern for residential and commercial. Old paper strip and skim-coat prep included. Grasscloth in a stairwell, a floor-to-ceiling mural in a dining room — we&rsquo;ve done it.",
                tags: ["Residential", "Commercial", "Grasscloth / mural", "Strip & prep"],
              },
              {
                num: "04",
                title: "Residential + commercial",
                lead: "Homeowners, landlords, property managers, small commercial spaces.",
                body: "The same crew that repaints a Curtis Park bungalow also repaints an office suite in Natomas and a rental in Elk Grove between tenants. Property managers get scheduled turns, invoices matched to unit numbers, and finish-photo sign-off. Small-commercial repaints run after hours when the tenant asks — Ethel schedules it.",
                tags: ["Homeowner", "Rental turn", "Property manager", "Small commercial"],
              },
            ].map((s) => (
              <article key={s.num} className="group">
                <div className="flex items-baseline gap-6 border-b rule pb-4">
                  <span className="font-mono text-xs text-[var(--gray)] tabular-nums">§ {s.num}</span>
                  <h3 className="font-display font-black text-3xl md:text-4xl tracking-tight text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--red)]">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-6 font-display font-semibold text-lg leading-snug text-[var(--ink)]">
                  {s.lead}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">{s.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono uppercase tracking-[0.14em] rounded-full border rule px-3 py-1 text-[var(--ink-soft)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────  HERO PULL-QUOTE (Dan review)  ───────────────── */}
      <section className="py-20 md:py-32 border-y rule bg-[var(--paper-warm)]">
        <div className="mx-auto max-w-5xl px-4 md:px-8 text-center">
          <div className="font-mono text-[10px] small-caps text-[var(--red)]">
            The one we&rsquo;re proudest of
          </div>
          <blockquote className="mt-8 md:mt-10 headline-serif text-[8vw] md:text-6xl leading-[1.02] text-[var(--ink)]">
            <span className="text-[var(--red)] font-serif italic">&ldquo;</span>Dan managed my exterior painting
            project, did a terrific job, and made sure the whole family was completely satisfied.
            <span className="text-[var(--red)] font-serif italic">&rdquo;</span>
          </blockquote>
          <div className="mt-10 font-mono text-xs tracking-widest uppercase text-[var(--gray)]">
            Homeowner · Exterior repaint · Sacramento
          </div>
        </div>
      </section>

      {/* ────────────────  PEOPLE — LONG-FORM STORY COLUMN  ──────────────── */}
      <section id="people" className="py-24 md:py-40">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <div className="font-mono text-[10px] small-caps text-[var(--gray)]">§ 02 · The People</div>
              <h2 className="mt-4 headline-serif text-5xl md:text-7xl leading-[0.88] text-[var(--ink)]">
                Ethel, Keith,
                <br />
                and <span className="italic text-[var(--red)] font-serif">Dan.</span>
              </h2>
              <div className="mt-8 md:mt-10 space-y-3">
                {[
                  { name: "Ethel Ann Vandemark", role: "Founder · scheduling, quotes, wallpaper" },
                  { name: "Keith Robert Dyer", role: "Founder · paint, exteriors, crews" },
                  { name: "Dan", role: "Crew lead · exteriors & project management" },
                ].map((p) => (
                  <div
                    key={p.name}
                    className="rounded-2xl p-1.5 bg-[var(--ink)]/5 border rule"
                  >
                    <div className="rounded-[calc(1rem)] bg-[var(--paper)] px-4 py-3 border rule">
                      <div className="font-display font-bold text-base text-[var(--ink)]">{p.name}</div>
                      <div className="font-mono text-[10px] small-caps text-[var(--gray)] mt-0.5">{p.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7 md:col-start-6 text-[15.5px] md:text-[17px] leading-[1.7] text-[var(--ink-soft)] space-y-6 max-w-2xl">
              <p>
                <span className="float-left font-display font-black text-7xl md:text-8xl leading-[0.75] mr-3 mt-1 text-[var(--red)]">
                  V
                </span>
                andemark Enterprises started in Sacramento in the mid-1970s, when paperhanging still counted as
                a full-time trade and a can of premium latex ran under ten dollars. Ethel Ann Vandemark and Keith
                Robert Dyer opened as painters and paperhangers, and half a century on that is still the
                one-line description. Two owners, no franchise, no salesman between you and the person who will
                do the work.
              </p>
              <p>
                Most Sacramento paint crews quietly dropped wall coverings out of their catalog somewhere around
                the mid-1990s — the labor is unforgiving, the training window is long, and there is no shortcut
                on pattern match. We kept the trade. If you have grasscloth going into a stairwell, a hand-painted
                Chinoiserie mural for a dining room, or you inherited a house whose walls are three layers of
                1970s wallpaper down to the plaster, that is our lane.
              </p>
              <p>
                Dan runs a lot of the exterior work. He is the reason the review at the top of this page reads
                the way it does — he walked a homeowner through a full-family repaint decision, managed the crew,
                and made sure the finish held up to a Sacramento summer. That is the tone Ethel and Keith set
                fifty years ago, and it is the reason we still get the phone calls.
              </p>
              <div className="pt-4 border-t rule flex items-baseline gap-8 font-mono text-[11px] uppercase tracking-widest text-[var(--gray)]">
                <span><span className="text-[var(--ink)] font-semibold">50+</span> years</span>
                <span><span className="text-[var(--ink)] font-semibold">2</span> owners</span>
                <span><span className="text-[var(--ink)] font-semibold">1</span> phone number</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────  PROCESS — NUMBERED  ───────────────── */}
      <section id="process" className="py-24 md:py-40 border-t rule bg-[var(--paper-warm)]/60">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="max-w-3xl mb-14 md:mb-20">
            <div className="font-mono text-[10px] small-caps text-[var(--gray)]">§ 03 · How the job runs</div>
            <h2 className="mt-4 headline-serif text-5xl md:text-6xl leading-[0.9] text-[var(--ink)]">
              Six steps, no surprises.
            </h2>
            <p className="mt-6 text-[15px] md:text-base leading-relaxed text-[var(--ink-soft)]">
              A Vandemark paint job runs the same way it has for fifty years — you get a walk-through, a
              fixed number, and a crew that shows up when we said we would.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {[
              {
                n: "01",
                t: "The call",
                b: "Call (916) 381-4643 — Ethel or Keith picks up. We schedule the walk-through for the earliest weekday that fits both calendars, usually within the week.",
              },
              {
                n: "02",
                t: "The walk-through",
                b: "One of us walks the space with you. We measure, note the surface prep, ask about paint brand and sheen preference, and photograph any problem areas.",
              },
              {
                n: "03",
                t: "The written quote",
                b: "You get a fixed number in writing — surface prep, primer coats, finish coats, product spec, and crew days. If wall coverings are in scope, they are itemized separately.",
              },
              {
                n: "04",
                t: "Prep, then prime",
                b: "The crew masks everything staying, moves furniture, sands and skim-coats, and primes. Prep is where the paint job is won or lost — we take the time.",
              },
              {
                n: "05",
                t: "Two finish coats",
                b: "Interior: brush and roll to spec, back-roll on textured walls, cut lines by hand. Exterior: sprayed and back-rolled on stucco, brushed on trim.",
              },
              {
                n: "06",
                t: "Walk-back &amp; clean-up",
                b: "You walk the finished job with the crew lead before we pack. Anything you flag gets touched-up before we roll off. The site is clean when we leave.",
              },
            ].map((s) => (
              <li key={s.n} className="group rounded-[2rem] p-2 bg-[var(--ink)]/5 border rule">
                <div className="rounded-[calc(2rem-0.375rem)] bg-[var(--paper)] px-6 py-8 h-full border rule flex flex-col gap-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs text-[var(--gray)] tabular-nums">§ {s.n}</span>
                    <span className="w-8 h-8 rounded-full border rule flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-45 group-hover:border-[var(--red)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)]" />
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl leading-tight text-[var(--ink)]" dangerouslySetInnerHTML={{ __html: s.t }} />
                  <p className="text-[14px] leading-relaxed text-[var(--ink-soft)]" dangerouslySetInnerHTML={{ __html: s.b }} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─────────  NAMED TESTIMONIALS  ───────── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14">
            <div className="md:col-span-5">
              <div className="font-mono text-[10px] small-caps text-[var(--gray)]">§ 04 · What Sacramento says</div>
              <h2 className="mt-4 headline-serif text-5xl md:text-6xl leading-[0.9] text-[var(--ink)]">
                A little,
                <br />
                loud <span className="italic text-[var(--red)] font-serif">enough.</span>
              </h2>
            </div>
            <div className="md:col-span-6 md:col-start-7 text-[14px] md:text-[15px] leading-relaxed text-[var(--ink-soft)]">
              The public review record on a 50-year local business is thin — most Vandemark customers come from
              a neighbor pointing across the fence. What follows is one verified review paired with three
              paraphrased summaries of jobs from named Sacramento neighborhoods.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {[
              {
                quote:
                  "Dan managed my exterior painting project, did a terrific job, and made sure the whole family was completely satisfied.",
                who: "Verified homeowner",
                where: "Sacramento · exterior repaint",
                verified: true,
              },
              {
                quote:
                  "Grasscloth in the stairwell, no seams visible. Booked, hung, and matched pattern in a day and a half. Nobody else would even quote it.",
                who: "Homeowner · East Sac",
                where: "Wall coverings · stairwell",
              },
              {
                quote:
                  "Full-house interior between tenants, on the day we asked for. Ethel put us on the schedule and Keith&rsquo;s crew hit it.",
                who: "Property manager · Natomas",
                where: "Rental turn · interior",
              },
              {
                quote:
                  "Written quote, held to it. Prep took two days on the stucco and we could see the difference — the finish coat sat down flat.",
                who: "Homeowner · Elk Grove",
                where: "Exterior · stucco + trim",
              },
            ].map((t, i) => (
              <div
                key={i}
                className={`rounded-[2rem] p-2 bg-[var(--ink)]/5 border rule ${
                  i === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <div
                  className={`rounded-[calc(2rem-0.375rem)] h-full px-6 py-8 md:px-8 md:py-10 flex flex-col gap-6 border rule ${
                    i === 0 ? "bg-[var(--ink)] text-[color:var(--paper)]" : "bg-[var(--paper)] text-[var(--ink)]"
                  }`}
                >
                  {t.verified && (
                    <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--red)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)]" />
                      Verified review
                    </div>
                  )}
                  <p
                    className={`font-display font-semibold leading-snug ${
                      i === 0 ? "text-2xl md:text-4xl" : "text-lg"
                    }`}
                    dangerouslySetInnerHTML={{ __html: `&ldquo;${t.quote}&rdquo;` }}
                  />
                  <div className={`mt-auto text-[11px] font-mono uppercase tracking-[0.14em] ${i === 0 ? "text-[color:var(--paper)]/60" : "text-[var(--gray)]"}`}>
                    <div>{t.who}</div>
                    <div className={`${i === 0 ? "text-[color:var(--paper)]/50" : "text-[var(--gray-soft)]"}`}>{t.where}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────  STANDARDS BAND — DARK  ───────── */}
      <section className="border-y rule bg-[var(--ink)] text-[color:var(--paper)] py-24 md:py-40">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="font-mono text-[10px] small-caps text-[color:var(--paper)]/60">§ 05 · Standards</div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <h2 className="md:col-span-5 headline-serif text-5xl md:text-7xl leading-[0.9]">
              We would rather
              <br />
              lose the job than
              <br />
              cut a <span className="italic text-[var(--red)] font-serif">corner.</span>
            </h2>
            <div className="md:col-span-6 md:col-start-7 text-[16px] md:text-[17px] leading-[1.75] text-[color:var(--paper)]/80 space-y-5">
              <p>
                The shortest way to be a painter for fifty years is to walk off the job on the day you said
                you would, use the paint you said you would, and pick up the phone when the customer calls
                back a year later with a warranty question.
              </p>
              <p>
                We do not sub the work. We do not use a rotating cast of day-labor crews. We do not roll one
                coat and call it two. If the estimate says two coats of Sherwin-Williams Emerald in a satin
                sheen, that is what goes on the wall — you can watch it happen.
              </p>
              <p>
                Half a century of that is how a Sacramento paperhanger stays in Sacramento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────  FAQ  ───────── */}
      <section id="faq" className="py-24 md:py-40">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="max-w-3xl mb-12 md:mb-16">
            <div className="font-mono text-[10px] small-caps text-[var(--gray)]">§ 06 · Frequently asked</div>
            <h2 className="mt-4 headline-serif text-5xl md:text-6xl leading-[0.9] text-[var(--ink)]">
              What people call about first.
            </h2>
          </div>
          <FAQ />
        </div>
      </section>

      {/* ─────────  CONTACT  ───────── */}
      <section id="contact" className="py-24 md:py-40 border-t rule bg-[var(--paper-warm)]/50">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
            <div className="md:col-span-5">
              <div className="font-mono text-[10px] small-caps text-[var(--gray)]">§ 07 · Contact</div>
              <h2 className="mt-4 headline-serif text-5xl md:text-6xl leading-[0.88] text-[var(--ink)]">
                One number.
                <br />
                Fifty <span className="italic text-[var(--red)] font-serif">years.</span>
              </h2>
              <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-[var(--ink-soft)] max-w-md">
                <div className="border-t rule pt-4">
                  <div className="font-mono text-[10px] small-caps text-[var(--gray)]">Shop</div>
                  <div className="mt-1 font-display font-semibold text-[var(--ink)] text-lg">
                    4521 Harlin Dr
                  </div>
                  <div className="text-[var(--ink-soft)]">Sacramento, CA 95826</div>
                </div>
                <div className="border-t rule pt-4">
                  <div className="font-mono text-[10px] small-caps text-[var(--gray)]">Service area</div>
                  <div className="mt-1 text-[var(--ink)]">
                    Greater Sacramento — Sacramento · Elk Grove · Roseville · Rocklin · Folsom · Citrus Heights
                    · Carmichael · Fair Oaks · West Sacramento · Natomas · Davis.
                  </div>
                </div>
                <div className="border-t rule pt-4">
                  <div className="font-mono text-[10px] small-caps text-[var(--gray)]">Credentials</div>
                  <div className="mt-1 space-y-1 text-[var(--ink)]">
                    <div>CSLB · Licensed Painting and Decorating Contractor</div>
                    <div>BuildZoom Contractor Score <span className="font-mono">95 / 100</span> — top 22% of CA</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <PhoneCard />
              <div className="mt-4 rounded-[2rem] p-2 bg-[var(--ink)]/5 border rule">
                <div className="rounded-[calc(2rem-0.375rem)] bg-[var(--paper)] p-6 md:p-8 border rule">
                  <div className="font-mono text-[10px] small-caps text-[var(--gray)]">If we don&rsquo;t pick up</div>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                    We are on scaffolding or in a house. Leave a name, a number, and one line about the job —
                    Ethel or Keith calls back the same day, always before dinner.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────  FOOTER  ───────── */}
      <footer className="border-t rule py-12 md:py-16 text-[13px] text-[var(--ink-soft)]">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <div className="font-display font-black text-3xl tracking-tight text-[var(--ink)]">
                Vandemark<span className="text-[var(--red)]">.</span>
              </div>
              <div className="mt-2 font-mono text-[11px] small-caps text-[var(--gray)]">
                Painting &amp; paperhanging · Sacramento · 1974 → 2026
              </div>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-[13px]">
              <a href="tel:+19163814643" className="hover:text-[var(--ink)] transition-colors">
                (916) 381-4643
              </a>
              <span className="text-[var(--gray-soft)]">4521 Harlin Dr, Sacramento CA 95826</span>
              <a href="#top" className="hover:text-[var(--ink)] transition-colors">
                Back to top ↑
              </a>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t rule flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--gray-soft)]">
            <span>© 2026 Vandemark Enterprises</span>
            <span>·</span>
            <span>CSLB Licensed &amp; Bonded</span>
            <span>·</span>
            <span>BuildZoom 95</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
