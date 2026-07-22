import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { availability, profile } from "@/lib/content";
import { withBasePath } from "@/lib/site";

/**
 * Direct contact details only — no form.
 * The site is statically exported, so a form would require a third-party
 * endpoint; recruiters reach out by email regardless.
 */
const channels = [
  {
    field: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    field: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    external: false,
  },
  {
    field: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
  {
    field: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
    external: true,
  },
  {
    field: "Location",
    value: profile.location,
    href: null,
    external: false,
  },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      eyebrow="Contact"
      title="Get in touch."
      lede="The fastest way to reach me is email. The full résumé is available as a PDF below."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <dl className="border-t border-hairline">
            {channels.map(({ field, value, href, external }) => (
              <div
                key={field}
                className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-hairline py-5"
              >
                <dt className="label-mono">{field}</dt>
                <dd className="text-[0.9375rem] font-medium break-all text-ink">
                  {href ? (
                    <a
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {/* Availability — stated once, here, and nowhere else on the site. */}
          <p className="mt-6 text-[0.9375rem] font-medium text-ink">
            {availability}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <div className="border border-hairline bg-surface p-7 lg:p-8">
            <h3 className="text-base font-semibold tracking-tight text-ink">
              Full résumé
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              The complete record — experience, technical skills, education and
              certifications — in a single PDF.
            </p>
            <ActionLink
              href={withBasePath(profile.resumePath)}
              download
              className="mt-6 w-full"
              data-print-hide
            >
              Download résumé
              <span className="font-mono text-[0.6875rem] opacity-70">PDF</span>
            </ActionLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
