import { ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-200 py-8 border-t border-blue-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm">
            <p className="mb-2">© 2025 NewEnglandWise. Data-driven insights for New England.</p>
            <p className="text-blue-300 text-xs">
              Educational purposes only. Always verify data with official sources.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="text-sm mb-2">Data Sources:</div>
            <div className="flex flex-wrap gap-4 text-xs">
              <a
                href="https://www.census.gov"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-cyan-300 transition-colors"
              >
                U.S. Census Bureau
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://www.countyhealthrankings.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-cyan-300 transition-colors"
              >
                County Health Rankings
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://electionlab.mit.edu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-cyan-300 transition-colors"
              >
                MIT Election Data
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
