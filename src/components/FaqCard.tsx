import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'How long do offers take?',
    answer:
      'Offers vary in time to complete. Depending on the partner offer, some may require a brief sign-up or trial period.',
  },
  {
    question: 'How many offers do I need to complete?',
    answer:
      'You will need to complete between 3 and 5 sponsored partner offers to qualify for a gift card.',
  },
  {
    question: 'When will I receive my reward?',
    answer:
      'Once all required offers are verified as complete, your gift card will be delivered to you via email.',
  },
];

export function FaqCard() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="rounded-[28px] bg-white p-6 shadow-[0_16px_40px_-20px_rgba(0,58,97,0.16),0_2px_10px_-3px_rgba(15,23,42,0.05)] ring-1 ring-brand-200/40 sm:px-7"
    >
      <h2
        id="faq-heading"
        className="font-display pb-2 text-base font-bold tracking-tight text-brand-800"
      >
        Common Questions
      </h2>

      <div className="divide-y divide-slate-100">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;

          return (
            <div key={item.question}>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex min-h-[48px] w-full items-center justify-between gap-4 py-3 text-left text-sm font-semibold text-slate-900 transition-colors duration-150 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-200 focus-visible:rounded-lg"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-brand-500 transition-transform duration-200 ease-out ${
                    isOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-3.5 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
