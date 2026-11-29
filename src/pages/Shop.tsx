import type { ComponentType } from 'react';
import {
  Pill,
  Sparkles,
  ShieldCheck,
  Thermometer,
  Wind,
  Droplet,
  Leaf,
  Droplets,
  Phone,
  Info,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import { stockCategories } from '@/data/products';
import { business } from '@/data/business';

const iconMap: Record<string, ComponentType<{ className?: string; strokeWidth?: string | number }>> = {
  Pill,
  Sparkles,
  ShieldCheck,
  Thermometer,
  Wind,
  Droplet,
  Leaf,
  Droplets,
};

export default function Shop() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Shop"
        title="Browse What We Stock"
        desc="A guide to what you'll find on our shelves, organised by category — for browsing only. Call or visit us to buy."
      />

      {/* Honest notice — no online ordering, no delivery, no cart */}
      <div className="border-b border-ink-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-5 py-6 sm:px-8">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
          <p className="text-sm leading-relaxed text-ink-600">
            We don&rsquo;t offer online ordering, delivery, or payment through
            this site. Ask us for current prices and
            availability by calling{' '}
            <a
              href={`tel:${business.phoneTel}`}
              className="font-semibold text-brand-600 hover:text-brand-700"
            >
              {business.phoneDisplay}
            </a>{' '}
            or visiting us in store.
          </p>
        </div>
      </div>

      {/* Hero banner — generic, non-branded medicine photo.
          The source photo is a small generation preview, so it's shown sharp
          at its native size inside a card, over a softly blurred, darkened
          copy of itself filling the full width behind it. */}
      <section className="relative isolate flex h-56 items-center justify-center overflow-hidden sm:h-72">
        <img
          src="/images/shop/hero.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-[0.55]"
        />
        <img
          src="/images/shop/hero.png"
          alt="Assorted medicine — tablets, capsules, and bottles"
          className="relative h-32 w-auto rounded-2xl object-cover shadow-2xl ring-4 ring-white/10 sm:h-44"
        />
      </section>

      {/* Category grid */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Categories"
            title="Shop by Category"
            desc="A guide to what you'll find on our shelves."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stockCategories.map((cat) => {
              const Icon = iconMap[cat.icon] || Pill;
              return (
                <div
                  key={cat.id}
                  className="overflow-hidden rounded-2xl border border-ink-200 bg-white"
                >
                  <div className="h-32 w-full overflow-hidden bg-ink-50">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-3 p-4">
                    <Icon className="h-4 w-4 shrink-0 text-brand-600" strokeWidth={1.75} />
                    <p className="flex-1 font-semibold text-ink-900">{cat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink-950 px-8 py-14 sm:flex-row sm:items-center sm:px-16">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Ready to pick something up?
              </h2>
              <p className="mt-3 text-ink-300">
                Walk in anytime we&rsquo;re open, or call ahead to check stock.
              </p>
            </div>
            <a
              href={`tel:${business.phoneTel}`}
              className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-400"
            >
              <Phone className="h-4 w-4" />
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
