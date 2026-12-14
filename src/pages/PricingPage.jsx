import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronDown, Minus } from 'lucide-react'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { Badge } from '../components/Badge'
import { PageHero } from '../sections/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { GridBackground } from '../components/GridBackground'
import { Cta } from '../sections/Cta'
import { Icon } from '../lib/icons'
import { pricingPage } from '../lib/content'
import { cn } from '../lib/cn'

const easing = [0.16, 1, 0.3, 1]

function CheckItem({ children, dark = false }) {
  return (
    <li className="flex items-start gap-2.5 text-sm">
      <span
        className={cn(
          'mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
          dark ? 'bg-coral text-paper' : 'bg-coral/10 text-deep',
        )}
      >
        <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
      </span>
      <span className={dark ? 'text-paper/80' : 'text-ink/70'}>{children}</span>
    </li>
  )
}

export function PricingPage() {
  const [open, setOpen] = useState(0)

  return (
    <>
      <PageHero
        eyebrow={pricingPage.eyebrow}
        titleA={pricingPage.titleA}
        titleB={pricingPage.titleB}
        description={pricingPage.description}
        note={pricingPage.note}
      />

      {/* intro */}
      <section className="relative pb-4 pt-14 md:pt-20">
        <Container className="max-w-4xl">
          <div className="grid gap-4 md:grid-cols-2">
            {pricingPage.intro.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08} className="h-full">
                <p className="h-full rounded-2xl border border-ink/[0.07] bg-paper/60 p-7 text-sm leading-relaxed text-ink/65">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* plans */}
      <section id="plans" className="relative scroll-mt-24 py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow={pricingPage.plansEyebrow}
            title={
              <>
                {pricingPage.plansTitleA}{' '}
                <span className="italic text-deep">{pricingPage.plansTitleB}</span>
              </>
            }
            description={pricingPage.plansNote}
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:items-stretch">
            {pricingPage.plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.08} className="h-full">
                <article
                  className={cn(
                    'relative flex h-full flex-col overflow-hidden rounded-3xl border p-8',
                    plan.highlight
                      ? 'border-deep bg-deep text-paper shadow-lift lg:-my-4 lg:py-12'
                      : 'border-ink/[0.08] bg-paper/70 text-ink',
                  )}
                >
                  {plan.highlight ? (
                    <>
                      <div
                        className="grid-lines-light absolute inset-0 opacity-40"
                        aria-hidden="true"
                      />
                      <span className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-coral/20 blur-[90px]" />
                    </>
                  ) : null}

                  <div className="relative flex flex-1 flex-col">
                    <span
                      className={cn(
                        'inline-flex w-fit items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]',
                        plan.highlight ? 'bg-coral text-paper' : 'bg-mint text-deep',
                      )}
                    >
                      {plan.badge}
                    </span>

                    <h3 className="mt-4 font-display text-3xl">{plan.name}</h3>
                    <p
                      className={cn(
                        'mt-1 text-sm font-medium',
                        plan.highlight ? 'text-coral' : 'text-deep',
                      )}
                    >
                      {plan.tagline}
                    </p>

                    <div className="mt-5 flex items-end gap-1.5">
                      <span className="font-display text-5xl">{plan.price}</span>
                      <span
                        className={cn(
                          'pb-1.5 text-sm',
                          plan.highlight ? 'text-paper/60' : 'text-ink/50',
                        )}
                      >
                        {plan.unit}
                      </span>
                    </div>

                    <p
                      className={cn(
                        'mt-4 text-sm leading-relaxed',
                        plan.highlight ? 'text-paper/70' : 'text-ink/60',
                      )}
                    >
                      {plan.description}
                    </p>

                    <div
                      className={cn(
                        'my-6 h-px',
                        plan.highlight ? 'bg-paper/15' : 'bg-ink/[0.07]',
                      )}
                      aria-hidden="true"
                    />

                    {plan.includeLead ? (
                      <p
                        className={cn(
                          'mb-3 text-[10px] font-semibold uppercase tracking-[0.18em]',
                          plan.highlight ? 'text-paper/50' : 'text-ink/40',
                        )}
                      >
                        {plan.includeLead}
                      </p>
                    ) : null}

                    <ul className="flex flex-col gap-2.5">
                      {plan.features.map((feature) => (
                        <CheckItem key={feature} dark={plan.highlight}>
                          {feature}
                        </CheckItem>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <div
                        className={cn(
                          'rounded-xl border p-4',
                          plan.highlight
                            ? 'border-paper/15 bg-paper/[0.06]'
                            : 'border-ink/[0.07] bg-paper/70',
                        )}
                      >
                        <p
                          className={cn(
                            'text-[10px] font-semibold uppercase tracking-[0.18em]',
                            plan.highlight ? 'text-coral' : 'text-deep',
                          )}
                        >
                          Ideal for
                        </p>
                        <p
                          className={cn(
                            'mt-1.5 text-xs leading-relaxed',
                            plan.highlight ? 'text-paper/70' : 'text-ink/60',
                          )}
                        >
                          {plan.idealFor}
                        </p>
                      </div>

                      <Button
                        to="/contact"
                        variant={plan.highlight ? 'primary' : 'outline'}
                        className="mt-5 w-full"
                      >
                        {plan.cta}
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* included modules */}
      <section id="included" className="relative scroll-mt-24 py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow={pricingPage.includedEyebrow}
            title={
              <>
                {pricingPage.includedTitleA}{' '}
                <span className="italic text-deep">{pricingPage.includedTitleB}</span>
              </>
            }
            description={pricingPage.includedDescription}
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {pricingPage.included.map((mod, i) => (
              <Reveal key={mod.name} delay={(i % 2) * 0.05} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-ink/[0.07] bg-paper/70 p-7 transition-all duration-300 hover:border-deep/20 hover:shadow-lift">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-deep">
                      <Icon name={mod.icon} className="h-5 w-5" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                        Module {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-2xl leading-tight text-ink">{mod.name}</h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink/60">{mod.description}</p>

                  <ul className="mt-5 grid gap-2 border-t border-ink/[0.06] pt-5 sm:grid-cols-2">
                    {mod.bullets.map((bullet) => (
                      <CheckItem key={bullet}>{bullet}</CheckItem>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* dashboards */}
      <section
        id="dashboards"
        className="relative scroll-mt-24 overflow-hidden bg-deep py-20 md:py-28"
      >
        <GridBackground variant="light" className="mask-fade-b opacity-60" />
        <span className="pointer-events-none absolute right-[-8rem] top-0 h-96 w-96 rounded-full bg-coral/15 blur-[130px]" />

        <Container className="relative">
          <SectionHeading
            dark
            eyebrow={pricingPage.dashboardsEyebrow}
            title={
              <>
                {pricingPage.dashboardsTitleA}{' '}
                <span className="italic text-coral">{pricingPage.dashboardsTitleB}</span>
              </>
            }
            description={pricingPage.dashboardsDescription}
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {pricingPage.dashboards.map((dash, i) => (
              <Reveal key={dash.name} delay={(i % 2) * 0.05} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-paper/12 bg-paper/[0.05] p-7">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-paper/10 text-mint">
                      <Icon name={dash.icon} className="h-5 w-5" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coral">
                        Dashboard {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-2xl leading-tight text-paper">
                        {dash.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-paper/65">{dash.description}</p>

                  <ul className="mt-5 grid gap-2 border-t border-paper/10 pt-5 sm:grid-cols-2">
                    {dash.capabilities.map((capability) => (
                      <CheckItem key={capability} dark>
                        {capability}
                      </CheckItem>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* comparison */}
      <section id="compare" className="relative scroll-mt-24 py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow={pricingPage.comparisonEyebrow}
            title={
              <>
                {pricingPage.comparisonTitleA}{' '}
                <span className="italic text-deep">{pricingPage.comparisonTitleB}</span>
              </>
            }
          />

          <Reveal>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-ink/[0.07] bg-paper/70">
              <table className="w-full min-w-[44rem] border-collapse text-left">
                <thead>
                  <tr className="border-b border-ink/[0.07]">
                    <th className="px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/40">
                      Feature / service
                    </th>
                    {pricingPage.comparisonColumns.map((column, i) => (
                      <th
                        key={column.key}
                        className={cn(
                          'px-6 py-5 text-center',
                          i === pricingPage.comparisonColumns.length - 1 && 'bg-deep',
                        )}
                      >
                        <span
                          className={cn(
                            'font-display text-lg',
                            i === pricingPage.comparisonColumns.length - 1
                              ? 'text-paper'
                              : 'text-ink',
                          )}
                        >
                          {column.label}
                        </span>
                        <span
                          className={cn(
                            'mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em]',
                            i === pricingPage.comparisonColumns.length - 1
                              ? 'text-coral'
                              : 'text-ink/40',
                          )}
                        >
                          {i === pricingPage.comparisonColumns.length - 1 ? 'Most complete' : 'Included'}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pricingPage.comparison.map((row) => (
                    <tr
                      key={row.feature}
                      className="border-b border-ink/[0.05] last:border-0"
                    >
                      <td className="px-6 py-4 text-sm text-ink/75">{row.feature}</td>
                      {pricingPage.comparisonColumns.map((column, i) => {
                        const included = row[column.key]
                        const highlight = i === pricingPage.comparisonColumns.length - 1
                        return (
                          <td
                            key={column.key}
                            className={cn('px-6 py-4 text-center', highlight && 'bg-deep')}
                          >
                            {included ? (
                              <span
                                className={cn(
                                  'inline-flex h-6 w-6 items-center justify-center rounded-full',
                                  highlight ? 'bg-coral/25 text-coral' : 'bg-mint text-deep',
                                )}
                              >
                                <Check className="h-3.5 w-3.5" strokeWidth={3} />
                              </span>
                            ) : (
                              <span
                                className={cn(
                                  'inline-flex h-6 w-6 items-center justify-center rounded-full',
                                  highlight
                                    ? 'bg-paper/10 text-paper/50'
                                    : 'bg-ink/5 text-ink/30',
                                )}
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </span>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* pricing at a glance */}
      <section className="relative pb-8 pt-4 md:pb-12">
        <Container>
          <SectionHeading
            eyebrow={pricingPage.glanceEyebrow}
            title={
              <>
                {pricingPage.glanceTitleA}{' '}
                <span className="italic text-deep">{pricingPage.glanceTitleB}</span>
              </>
            }
          />

          <Reveal>
            <div className="mt-10 overflow-hidden rounded-2xl border border-ink/[0.07] bg-paper/70">
              <div className="grid divide-y divide-ink/[0.07] md:grid-cols-3 md:divide-x md:divide-y-0">
                {pricingPage.glance.map((item, i) => (
                  <div key={item.plan} className="flex flex-col gap-3 p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl text-ink">{item.plan}</span>
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider',
                          i === pricingPage.glance.length - 1
                            ? 'bg-coral text-paper'
                            : 'bg-mint text-deep',
                        )}
                      >
                        Plan {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="font-display text-4xl text-deep">
                      {item.price}
                      <span className="ml-1 font-sans text-xs font-medium text-ink/45">
                        / employee / month
                      </span>
                    </p>
                    <p className="text-sm leading-relaxed text-ink/60">{item.included}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-center text-xs uppercase tracking-[0.18em] text-ink/40">
              All plans are priced per employee, per month
            </p>
          </Reveal>
        </Container>
      </section>

      {/* which plan */}
      <section className="relative py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow={pricingPage.whichEyebrow}
            title={
              <>
                {pricingPage.whichTitleA}{' '}
                <span className="italic text-deep">{pricingPage.whichTitleB}</span>
              </>
            }
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {pricingPage.which.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.06} className="h-full">
                <article className="flex h-full flex-col gap-3 rounded-2xl border border-ink/[0.07] bg-paper/70 p-7">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint font-display text-lg text-deep">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-2xl text-ink">{item.name}</h3>
                  <p className="text-sm leading-relaxed text-ink/60">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="relative pb-24 pt-4 md:pb-28">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow={pricingPage.faqEyebrow}
            title={
              <>
                {pricingPage.faqTitleA}{' '}
                <span className="italic text-deep">{pricingPage.faqTitleB}</span>
              </>
            }
          />

          <div className="mt-10 flex flex-col gap-3">
            {pricingPage.faq.map((item, i) => {
              const isOpen = open === i
              return (
                <Reveal key={item.q} delay={i * 0.04}>
                  <div
                    className={cn(
                      'overflow-hidden rounded-2xl border transition-colors',
                      isOpen
                        ? 'border-deep/25 bg-paper'
                        : 'border-ink/[0.07] bg-paper/70 hover:border-ink/20',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-sm font-semibold text-ink sm:text-base">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 text-deep transition-transform duration-300',
                          isOpen && 'rotate-180',
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: easing }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-sm leading-relaxed text-ink/60">
                            {item.a}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* commitment */}
      <section className="relative pb-20 md:pb-28">
        <Container className="max-w-4xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-deep/10 bg-mint/60 p-8 text-center md:p-14">
              <div className="grid-lines-mint absolute inset-0 opacity-40" aria-hidden="true" />
              <div className="relative flex flex-col items-center gap-5">
                <Badge>{pricingPage.commitment.eyebrow}</Badge>
                <div className="flex max-w-2xl flex-col gap-4">
                  {pricingPage.commitment.paragraphs.map((paragraph, i) => (
                    <p key={i} className="text-sm leading-relaxed text-ink/70 md:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <p className="mt-2 max-w-2xl text-balance font-display text-2xl leading-snug text-ink md:text-4xl">
                  {pricingPage.commitment.statement}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-deep">
                  {pricingPage.commitment.signature}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <Cta />
    </>
  )
}
