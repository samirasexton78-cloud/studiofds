import { Button } from '@/components/ui/button';
import { LayoutGrid, Cpu, Leaf, ScrollText, Thermometer } from 'lucide-react';

export default function Filters() {
  return (
    <section className="mb-8">
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 backdrop-blur-xl bg-slate-900/65 rounded-xl border border-primary/20">
        <div className="flex flex-wrap gap-3">
          <Button size="sm" className="h-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-background-dark text-xs font-bold uppercase hover:bg-white">
            <LayoutGrid className="h-4 w-4" />
            All Sectors
          </Button>
          <Button variant="outline" size="sm" className="h-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white/60 hover:text-primary hover:border-primary/50 transition-all text-xs font-bold uppercase">
            <Cpu className="h-4 w-4" />
            Cybernetic
          </Button>
          <Button variant="outline" size="sm" className="h-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white/60 hover:text-primary hover:border-primary/50 transition-all text-xs font-bold uppercase">
            <Leaf className="h-4 w-4" />
            Bio-Luminescent
          </Button>
          <Button variant="outline" size="sm" className="h-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border-white/10 text-white/60 hover:text-primary hover:border-primary/50 transition-all text-xs font-bold uppercase">
            <ScrollText className="h-4 w-4" />
            Historical
          </Button>
        </div>
        <div className="flex items-center gap-6 px-4 py-2 border-l border-white/10">
          <div className="text-[10px] tracking-widest text-white/40 uppercase">Filter by Atmosphere</div>
          <div className="flex items-center gap-2">
            <Thermometer className="text-primary h-4 w-4" />
            <span className="text-xs font-bold digital-number">24°C - 32°C</span>
          </div>
        </div>
      </div>
    </section>
  );
}
