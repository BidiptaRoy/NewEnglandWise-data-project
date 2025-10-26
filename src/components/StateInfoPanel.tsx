import { DollarSign, GraduationCap, Heart, Shield, Vote, Plus, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { State } from '../types/dashboard';

interface StateInfoPanelProps {
  state: State | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToComparison: (state: State) => void;
  isInComparison: boolean;
}

export function StateInfoPanel({
  state,
  isOpen,
  onClose,
  onAddToComparison,
  isInComparison,
}: StateInfoPanelProps) {
  if (!state) return null;

  const politicalData = [
    { name: 'Democrat', value: state.politicalDistribution.democrat, color: '#3b82f6' },
    { name: 'Republican', value: state.politicalDistribution.republican, color: '#ef4444' },
    { name: 'Other', value: state.politicalDistribution.other, color: '#94a3b8' },
  ];

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
        <SheetHeader className="pb-4">
          <SheetTitle className="flex items-center justify-between">
            <div>
              <div>{state.name}</div>
              <div className="text-sm text-slate-600 mt-1">{state.abbreviation}</div>
            </div>
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-4 mt-6">
          {/* Median Income */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-slate-900">
                <DollarSign className="w-5 h-5 text-green-600" />
                Median Income
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-slate-900">
                ${state.medianIncome.toLocaleString()}
              </div>
              <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-600 transition-all"
                  style={{
                    width: `${((state.medianIncome - 55000) / 35000) * 100}%`,
                  }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Education Level */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-slate-900">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                Education Level
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-slate-900">{state.educationLevel}%</div>
              <div className="text-sm text-slate-600">
                Population with bachelor's degree or higher
              </div>
              <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all"
                  style={{ width: `${(state.educationLevel / 50) * 100}%` }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Healthcare Access */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-slate-900">
                <Heart className="w-5 h-5 text-red-600" />
                Healthcare Access
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-slate-900">{state.healthcareAccess}%</div>
              <div className="text-sm text-slate-600">Population with health coverage</div>
              <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-600 transition-all"
                  style={{ width: `${state.healthcareAccess}%` }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Crime Rate */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-slate-900">
                <Shield className="w-5 h-5 text-amber-600" />
                Crime Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-slate-900">{state.crimeRate}</div>
              <div className="text-sm text-slate-600">
                Incidents per 1,000 residents (lower is better)
              </div>
              <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-600 transition-all"
                  style={{
                    width: `${((3 - state.crimeRate) / 2) * 100}%`,
                  }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Political Distribution */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-slate-900">
                <Vote className="w-5 h-5 text-purple-600" />
                Political Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-slate-600 mb-4">Last presidential election</div>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={politicalData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={70}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {politicalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Compare Button */}
          <Button
            onClick={() => onAddToComparison(state)}
            disabled={isInComparison}
            className="w-full bg-cyan-600 hover:bg-cyan-700"
          >
            {isInComparison ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Added to Comparison
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-2" />
                Add to Comparison
              </>
            )}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
