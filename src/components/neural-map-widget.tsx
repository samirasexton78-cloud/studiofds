import { Globe } from 'lucide-react';

export default function NeuralMapWidget() {
  return (
    <div className="fixed bottom-8 left-8 z-50 hidden xl:block">
      <div className="backdrop-blur-xl bg-slate-900/65 rounded-xl p-4 border border-primary/20 flex flex-col items-center">
        <div className="w-32 h-32 relative mb-2">
          {/* Abstract Globe Representation */}
          <div className="absolute inset-0 rounded-full border border-primary/20 border-dashed animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute inset-2 rounded-full border border-primary/40 border-dashed animate-[spin_15s_linear_infinite_reverse]"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Globe className="h-12 w-12 text-primary opacity-40" />
          </div>
          {/* Node Points */}
          <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_theme(colors.primary)]"></div>
          <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_8px_theme(colors.accent)]"></div>
        </div>
        <div className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/60">NEURAL MAPPING ACTIVE</div>
      </div>
    </div>
  );
}
