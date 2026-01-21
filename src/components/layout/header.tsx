import { CodeXml, LogIn, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-40 px-6 py-4">
      <div className="max-w-7xl mx-auto backdrop-blur-2xl bg-slate-900/60 rounded-xl px-8 py-3 flex items-center justify-between border-b border-primary/20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 text-primary">
            <CodeXml className="h-8 w-8" />
            <h1 className="text-xl font-bold tracking-widest uppercase">Timgad Travel</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8 ml-8">
            <a className="text-xs font-medium uppercase tracking-widest text-primary hover:text-white transition-colors" href="#">Neural Grid</a>
            <a className="text-xs font-medium uppercase tracking-widest text-white/60 hover:text-primary transition-colors" href="#">Expeditions</a>
            <a className="text-xs font-medium uppercase tracking-widest text-white/60 hover:text-primary transition-colors" href="#">Timeline</a>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/50 h-3.5 w-3.5" />
            <input className="bg-black/40 border border-primary/20 rounded-lg pl-10 pr-4 py-1.5 text-xs tracking-widest focus:ring-1 focus:ring-primary focus:border-primary outline-none w-64 placeholder:text-primary/30" placeholder="COORDINATE SEARCH..." type="text" />
          </div>
          <Button className="bg-primary text-background-dark px-6 py-2 rounded-lg text-xs font-bold tracking-tighter hover:bg-white transition-all uppercase flex items-center gap-2">
            <LogIn className="h-4 w-4" />
            System Login
          </Button>
        </div>
      </div>
    </header>
  );
}
