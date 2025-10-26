import { useState } from 'react';
import { Header } from './components/Header';
import { MapSection } from './components/MapSection';
import { CalculatorSection } from './components/CalculatorSection';
import { FilterToolbar } from './components/FilterToolbar';
import { ComparisonDashboard } from './components/ComparisonDashboard';
import { Footer } from './components/Footer';
import { StateInfoPanel } from './components/StateInfoPanel';
import type { State, DatasetType } from './types/dashboard';

export default function App() {
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [selectedDataset, setSelectedDataset] = useState<DatasetType>('income');
  const [comparisonList, setComparisonList] = useState<State[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const handleStateClick = (state: State) => {
    setSelectedState(state);
    setIsPanelOpen(true);
  };

  const handleAddToComparison = (state: State) => {
    if (comparisonList.length < 6 && !comparisonList.find(s => s.id === state.id)) {
      setComparisonList([...comparisonList, state]);
    }
  };

  const handleRemoveFromComparison = (stateId: string) => {
    setComparisonList(comparisonList.filter(s => s.id !== stateId));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 flex flex-col">
      <Header />
      
      <main className="flex-1 flex flex-col">
        <FilterToolbar
          selectedDataset={selectedDataset}
          onDatasetChange={setSelectedDataset}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <div className="flex-1 relative">
          {selectedDataset === 'calculator' ? (
            <CalculatorSection />
          ) : (
            <>
              <MapSection
                selectedDataset={selectedDataset}
                onStateClick={handleStateClick}
                searchQuery={searchQuery}
              />
              
              <StateInfoPanel
                state={selectedState}
                isOpen={isPanelOpen}
                onClose={() => setIsPanelOpen(false)}
                onAddToComparison={handleAddToComparison}
                isInComparison={selectedState ? comparisonList.some(s => s.id === selectedState.id) : false}
              />
            </>
          )}
        </div>
        
        {comparisonList.length > 0 && selectedDataset !== 'calculator' && (
          <ComparisonDashboard
            states={comparisonList}
            onRemoveState={handleRemoveFromComparison}
          />
        )}
      </main>
      
      <Footer />
    </div>
  );
}
