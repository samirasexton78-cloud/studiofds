import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Compass } from 'lucide-react';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section className="mb-12">
      <div className="relative rounded-xl overflow-hidden min-h-[400px] flex items-center p-12 border border-primary/10">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover z-0"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/70 to-background-dark/40 z-0"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 text-primary mb-4">
            <span className="inline-block w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="text-xs font-bold tracking-[0.3em] uppercase">System Status: Online</span>
          </div>
          <h2 className="text-5xl font-bold leading-none mb-6 tracking-tighter uppercase">Explore the <span className="text-primary">Unseen</span> Grid</h2>
          <p className="text-white/60 text-lg mb-8 leading-relaxed max-w-lg">
            Initialize high-fidelity neural travel. Access the world's first HUD-integrated destination catalog with real-time bio-metric atmospheric data.
          </p>
          <div className="flex gap-4">
            <Button
              variant="outline"
              className="hud-border bg-slate-900/60 backdrop-blur-xl px-8 py-3 rounded-lg text-xs font-bold tracking-widest uppercase hover:bg-primary/10 transition-colors h-auto border-primary/30 text-white"
            >
              Initialize Search
            </Button>
            <Button
              variant="outline"
              className="bg-primary/20 border-primary/40 px-8 py-3 rounded-lg text-xs font-bold tracking-widest uppercase hover:bg-primary/30 transition-colors flex items-center gap-2 h-auto text-white"
            >
              <Compass className="h-4 w-4" />
              View Coordinates
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
