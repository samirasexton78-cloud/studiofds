import Header from '@/components/layout/header';
import Hero from '@/components/hero';
import Filters from '@/components/filters';
import DestinationGrid from '@/components/destination-grid';
import AIChatWidget from '@/components/ai-chat-widget';
import NeuralMapWidget from '@/components/neural-map-widget';

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-28 px-6 pb-20 max-w-7xl mx-auto">
        <Hero />
        <Filters />
        <DestinationGrid />
      </main>
      <AIChatWidget />
      <NeuralMapWidget />
    </>
  );
}
