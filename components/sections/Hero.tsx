import { ActionLink } from "@/components/ui/ActionLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  heroCapabilities,
  heroStatement,
  heroSupport,
  keyFacts,
  profile,
} from "@/lib/content";
import { withBasePath } from "@/lib/site";

/**
 * The "title block" — the specification panel found on every engineering
 * drawing. It states role, employer, client and focus as plain fact, which is
 * exactly what a BIM Manager scans for first.
 */
const titleBlock = [
  { field: "Role", value: profile.role },
  { field: "Specialism", value: profile.specialism },
  { field: "Builds", value: "Revit plug-ins · WPF tooling · REST integration" },
  { field: "Employer", value: "LTM" },
  { field: "Client", value: "L&T Construction" },
  { field: "Domain", value: "Structural formwork automation" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Drafting-grid motif: hairline rules on a 72px module.
          A straight top-to-bottom fade — a radial mask made the grid dissolve
          in patches, which read as a rendering artifact rather than intent. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px] opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--hairline) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, #000 0%, transparent 92%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, transparent 92%)",
        }}
      />

      <Container className="relative">
        <div className="grid items-start gap-10 pt-12 pb-12 md:pt-16 lg:grid-cols-12 lg:gap-12 lg:pt-20 lg:pb-16">
          {/* Identity and positioning */}
          <div className="lg:col-span-7">
            <Reveal>
              <h1 className="text-display font-semibold text-ink">
                {profile.name}
              </h1>

              {/* The single most important line on the site: what she is.
                  Sized as a primary heading, not a caption. */}
              <p className="mt-4 max-w-lg text-h3 font-medium text-balance text-ink">
                {profile.role}
                <span className="text-ink-subtle"> — </span>
                {profile.specialism}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-xl text-lede text-pretty text-ink">
                {heroStatement}
              </p>
              <p className="mt-3.5 max-w-xl text-[0.9375rem] leading-relaxed text-pretty text-ink-muted">
                {heroSupport}
              </p>

              {/* First-glance capability scan — the terms a BIM Developer
                  posting is screened against, all drawn from the résumé. */}
              <ul
                aria-label="Core technologies"
                className="mt-6 flex flex-wrap gap-2"
              >
                {heroCapabilities.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-hairline-strong px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16}>
              <div
                data-print-hide
                className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <ActionLink href="#projects">View work</ActionLink>
                <ActionLink
                  href={withBasePath(profile.resumePath)}
                  download
                  variant="secondary"
                >
                  Download résumé
                  <span className="font-mono text-[0.6875rem] text-ink-subtle">
                    PDF
                  </span>
                </ActionLink>
              </div>
            </Reveal>
          </div>

          {/* Title block */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <dl className="border border-hairline bg-surface-raised shadow-[var(--shadow-card)]">
              {titleBlock.map(({ field, value }) => (
                <div
                  key={field}
                  className="flex items-baseline justify-between gap-6 border-b border-hairline px-5 py-3 last:border-b-0"
                >
                  <dt className="label-mono shrink-0">{field}</dt>
                  <dd className="text-right text-sm font-medium text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>

      {/* Quantitative credibility strip — every figure is stated on the résumé. */}
      <div className="border-y border-hairline bg-surface">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {keyFacts.map(({ value, unit, label }, i) => (
              <Reveal
                key={label}
                delay={i * 0.05}
                /* Rules sit between cells only: no left rule on the first cell
                   of a row, no top rule on the first row, at either breakpoint. */
                className="border-l border-hairline py-5 pr-6 pl-6 [&:nth-child(2n+1)]:border-l-0 [&:nth-child(2n+1)]:pl-0 [&:nth-child(n+3)]:border-t lg:border-l lg:px-8 lg:[&:first-child]:pl-0 lg:[&:nth-child(2n+1)]:border-l lg:[&:nth-child(2n+1)]:pl-8 lg:[&:nth-child(n+3)]:border-t-0 lg:[&:first-child]:border-l-0"
              >
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block text-h3 font-semibold tracking-tight text-ink tabular-nums">
                    {value}
                    {unit ? (
                      <span className="ml-1.5 font-mono text-xs font-normal tracking-normal text-ink-subtle">
                        {unit}
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-2 block text-sm leading-snug text-ink-muted">
                    {label}
                  </span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
