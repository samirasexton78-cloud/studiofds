import { destinations } from '@/lib/destinations';
import DestinationCard from './destination-card';

export default function DestinationGrid() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {destinations.map(destination => (
        <DestinationCard key={destination.id} destination={destination} />
      ))}
    </section>
  );
}
