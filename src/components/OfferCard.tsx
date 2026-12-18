import { useState } from 'react';
import { ArrowRight, Gift } from 'lucide-react';

/**
 * Single source of truth for customizing this reward offer.
 * Update the values below to repurpose the landing page for any brand or amount.
 */
export const OFFER_CONFIG = {
  heroImage: '/src/assets/images/build_bear_250_blue_hero_1797623238594.jpg',
  heroAlt: 'Two plush teddy bears holding a $250 Build-A-Bear gift card with blue ribbons and gifts',
  logoImage: '/src/assets/images/build_a_bear_logo_1797622800705.jpg',
  logoAlt: 'Build-A-Bear Workshop Logo',
  rewardAmount: '$250',
  towardsText: 'Build-A-Bear Reward',
  subtitleText: 'Build-A-Bear gift card worth $250',
  eligibilityNote: 'Terms and eligibility requirements apply.',
  buttonLabel: 'Continue',
  claimUrl: 'https://linkthem.net/?offer_id=4664&aff_id=215569',
} as const;

const OFFER_STEPS = [
  'Click the Button Below',
  'Enter Email and Basic Info',
  'Complete 3-5 Recommended Deals',
  'Claim Reward in your Email',
] as const;

export function OfferCard() {
  const [heroFailed, setHeroFailed] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      {/* Main hero offer card matching reference layout in royal blue palette */}
      <section
        aria-label="Gift card offer"
        className="overflow-hidden rounded-[28px] bg-white shadow-[0_20px_48px_-18px_rgba(0,58,97,0.2),0_4px_12px_-4px_rgba(15,23,42,0.06)] ring-1 ring-brand-200/40"
      >
        {/* Top rounded hero image */}
        <div className="w-full overflow-hidden rounded-b-[26px] bg-brand-50">
          {heroFailed ? (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-brand-50 text-brand-500">
              <Gift className="h-12 w-12 stroke-[1.5]" aria-hidden="true" />
              <span className="mt-2 font-display text-2xl font-bold text-brand-800">
                {OFFER_CONFIG.rewardAmount}
              </span>
            </div>
          ) : (
            <img
              src={OFFER_CONFIG.heroImage}
              alt={OFFER_CONFIG.heroAlt}
              referrerPolicy="no-referrer"
              onError={() => setHeroFailed(true)}
              className="block aspect-[16/9] w-full object-cover select-none"
            />
          )}
        </div>

        {/* Offer details and primary button */}
        <div className="px-6 pt-5 pb-6 sm:px-7 sm:pt-6 sm:pb-7">
          <h1 className="font-display text-[26px] leading-tight font-extrabold tracking-tight text-brand-800 sm:text-[28px]">
            <span className="inline-block animate-breathe tabular-nums">
              {OFFER_CONFIG.rewardAmount}
            </span>{' '}
            {OFFER_CONFIG.towardsText}
          </h1>

          <p className="mt-1.5 text-[15px] font-medium text-slate-600">
            {OFFER_CONFIG.subtitleText}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {OFFER_CONFIG.eligibilityNote}
          </p>

          <a
            href={OFFER_CONFIG.claimUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand-500 px-6 text-base font-bold tracking-wide text-white shadow-[0_10px_24px_-8px_rgba(0,96,169,0.58)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-[0_14px_28px_-8px_rgba(0,96,169,0.68)] active:translate-y-0 active:bg-brand-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 whitespace-nowrap"
          >
            <span>{OFFER_CONFIG.buttonLabel}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-5 w-5 stroke-[2.25] transition-transform duration-200 ease-out group-hover:translate-x-1"
            />
          </a>
        </div>
      </section>

      {/* Steps card */}
      <section
        aria-labelledby="steps-heading"
        className="rounded-[28px] bg-white p-6 shadow-[0_16px_40px_-20px_rgba(0,58,97,0.16),0_2px_10px_-3px_rgba(15,23,42,0.05)] ring-1 ring-brand-200/40 sm:px-7"
      >
        <h2
          id="steps-heading"
          className="font-display text-base font-bold tracking-tight text-brand-800"
        >
          How to Claim
        </h2>
        <ol className="mt-4 space-y-3">
          {OFFER_STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white tabular-nums"
              >
                {index + 1}
              </span>
              <span className="text-sm font-medium text-slate-800">{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
