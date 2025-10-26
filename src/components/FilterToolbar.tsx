import { Search } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import type { DatasetType } from '../types/dashboard';

interface FilterToolbarProps {
  selectedDataset: DatasetType;
  onDatasetChange: (dataset: DatasetType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const datasets: { value: DatasetType; label: string; icon: string }[] = [
  { value: 'income', label: 'Income', icon: '💵' },
  { value: 'education', label: 'Education', icon: '🎓' },
  { value: 'healthcare', label: 'Healthcare', icon: '🏥' },
  { value: 'crime', label: 'Crime', icon: '🚔' },
  { value: 'politics', label: 'Politics', icon: '🗳️' },
  { value: 'calculator', label: 'Calculator', icon: '🧮' },
];

export function FilterToolbar({
  selectedDataset,
  onDatasetChange,
  searchQuery,
  onSearchChange,
}: FilterToolbarProps) {
  return (
    <div className="bg-blue-800 border-b border-blue-700 py-4 shadow-md">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            {datasets.map((dataset) => (
              <Button
                key={dataset.value}
                variant={selectedDataset === dataset.value ? 'default' : 'outline'}
                onClick={() => onDatasetChange(dataset.value)}
                className={
                  selectedDataset === dataset.value
                    ? 'bg-cyan-500 hover:bg-cyan-600 text-white border-cyan-400'
                    : 'bg-blue-700 hover:bg-blue-600 text-blue-100 border-blue-600'
                }
              >
                <span className="mr-2">{dataset.icon}</span>
                {dataset.label}
              </Button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
            <Input
              type="text"
              placeholder="Search state..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-blue-700 border-blue-600 text-blue-100 placeholder:text-blue-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
