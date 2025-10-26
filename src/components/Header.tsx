import { Navigation } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-800 border-b border-blue-700 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <Navigation className="w-6 h-6 text-cyan-400" />
              <h1 className="text-white">NewEnglandWise</h1>
            </div>
            <p className="text-blue-200 text-sm mt-1">
              Explore where life thrives in New England.
            </p>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-blue-100 hover:text-cyan-300 transition-colors">
              Home
            </a>
            <a href="#about" className="text-blue-100 hover:text-cyan-300 transition-colors">
              About
            </a>
            <a href="#data-sources" className="text-blue-100 hover:text-cyan-300 transition-colors">
              Data Sources
            </a>
            <a href="#contact" className="text-blue-100 hover:text-cyan-300 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
