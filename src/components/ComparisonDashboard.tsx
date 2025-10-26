import { X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { State } from '../types/dashboard';

interface ComparisonDashboardProps {
  states: State[];
  onRemoveState: (stateId: string) => void;
}

export function ComparisonDashboard({ states, onRemoveState }: ComparisonDashboardProps) {
  if (states.length === 0) return null;

  // Prepare data for charts
  const incomeData = states.map((s) => ({
    name: s.abbreviation,
    income: s.medianIncome,
  }));

  const educationData = states.map((s) => ({
    name: s.abbreviation,
    education: s.educationLevel,
  }));

  const healthcareData = states.map((s) => ({
    name: s.abbreviation,
    healthcare: s.healthcareAccess,
  }));

  const crimeData = states.map((s) => ({
    name: s.abbreviation,
    crime: s.crimeRate,
  }));

  return (
    <div className="bg-gradient-to-br from-blue-50 to-white border-t border-blue-300 py-8">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-blue-900">State Comparison</h2>
          <div className="text-sm text-blue-700">
            Comparing {states.length} {states.length === 1 ? 'state' : 'states'}
          </div>
        </div>

        {/* State tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {states.map((state) => (
            <div
              key={state.id}
              className="flex items-center gap-2 px-3 py-2 bg-blue-100 text-blue-900 rounded-full border border-blue-300"
            >
              <span>{state.name}</span>
              <button
                onClick={() => onRemoveState(state.id)}
                className="hover:bg-blue-200 rounded-full p-1 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-blue-200 bg-white">
            <CardHeader>
              <CardTitle className="text-blue-900">Median Income</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={incomeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="income" fill="#0891b2" name="Income ($)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-white">
            <CardHeader>
              <CardTitle className="text-blue-900">Education Level (%)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={educationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="education" fill="#3b82f6" name="Bachelor's or Higher (%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-white">
            <CardHeader>
              <CardTitle className="text-blue-900">Healthcare Access (%)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={healthcareData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="healthcare" fill="#ef4444" name="Coverage (%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-white">
            <CardHeader>
              <CardTitle className="text-blue-900">Crime Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={crimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="crime" fill="#f59e0b" name="Incidents per 1K" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
