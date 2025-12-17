import { Zap } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 glow-border-strong bg-card/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center glow-border animate-glow-pulse">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <span className="text-2xl glow-text">NeoDiet AI</span>
          </div>
          <div className="flex items-center gap-6">
            <a 
              href="#" 
              className="text-foreground hover:text-primary transition-colors relative group"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
            <a 
              href="#" 
              className="text-foreground hover:text-primary transition-colors relative group"
            >
              Features
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
            <a 
              href="#" 
              className="text-foreground hover:text-primary transition-colors relative group"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
