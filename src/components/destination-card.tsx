import type { Destination } from '@/lib/destinations';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Star } from 'lucide-react';

type DestinationCardProps = {
  destination: Destination;
};

export default function DestinationCard({ destination }: DestinationCardProps) {
  const image = PlaceHolderImages.find(img => img.id === destination.imageId);

  return (
    <div className="group relative aspect-[4/5] rounded-xl overflow-hidden hud-border hover:shadow-[0_0_20px_theme(colors.primary/0.2)] hover:scale-105 hover:border-primary/80 transition-all duration-500 cursor-pointer">
      {image && (
        <Image
          src={image.imageUrl}
          alt={image.description}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          data-ai-hint={image.imageHint}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-80"></div>

      {/* HUD Overlays */}
      <div className="absolute top-4 left-4 flex flex-col gap-1">
        <div className="bg-black/60 backdrop-blur-md px-2 py-1 border-l-2 border-primary">
          <span className="text-[9px] font-bold text-primary tracking-widest uppercase">COORD: {destination.coords}</span>
        </div>
        {destination.isPremium && (
          <div className="bg-black/60 backdrop-blur-md px-2 py-1 border-l-2 border-accent">
            <span className="text-[9px] font-bold text-accent tracking-widest uppercase">PREMIUM ACCESS</span>
          </div>
        )}
      </div>

      {destination.rating && (
        <div className="absolute top-4 right-4 bg-primary/20 backdrop-blur-md px-2 py-1 rounded border border-primary/30">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 text-accent fill-accent" />
            <span className="text-[10px] font-bold digital-number">{destination.rating.toFixed(1)}</span>
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="mb-2 text-xs font-bold text-primary/80 tracking-[0.2em] uppercase">{destination.subtitle}</div>
        <h3 className="text-3xl font-bold mb-4 tracking-tighter uppercase leading-none">{destination.name}</h3>
        <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-4">
          <div>
            <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">Duration</div>
            <div className="text-sm font-bold digital-number">{destination.duration}</div>
          </div>
          <div className="text-right">
            <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">Entry Price</div>
            <div className="text-sm font-bold text-primary digital-number">{destination.price}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
