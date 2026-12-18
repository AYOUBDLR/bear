import { FaqCard } from './components/FaqCard';
import { OfferCard } from './components/OfferCard';

export default function App() {
  return (
    <div className="gingham-canvas min-h-screen px-4 py-8 sm:py-12">
      <main className="mx-auto flex w-full max-w-[460px] flex-col gap-5">
        <OfferCard />
        <FaqCard />
      </main>
    </div>
  );
}
