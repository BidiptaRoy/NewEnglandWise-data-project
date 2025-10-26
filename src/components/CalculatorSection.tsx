import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { states } from '../data/states';
import type { State, UserPreferences } from '../types/dashboard';
import { DollarSign, Vote, GraduationCap, MapPin } from 'lucide-react';

export function CalculatorSection() {
  const [preferences, setPreferences] = useState<UserPreferences>({
    income: 0,
    politicalStanding: '',
    educationPreference: '',
  });
  const [results, setResults] = useState<Array<{ state: State; score: number }>>([]);
  const [showResults, setShowResults] = useState(false);

  const calculateMatch = () => {
    if (!preferences.income || !preferences.politicalStanding || !preferences.educationPreference) {
      return;
    }

    const scoredStates = states.map((state) => {
      let score = 0;

      // Income matching (40% weight)
      const incomeDiff = Math.abs(state.medianIncome - preferences.income);
      const incomeScore = Math.max(0, 100 - (incomeDiff / 1000));
      score += incomeScore * 0.4;

      // Political alignment (40% weight)
      if (preferences.politicalStanding === 'democrat') {
        score += (state.politicalDistribution.democrat / 100) * 40;
      } else if (preferences.politicalStanding === 'republican') {
        score += (state.politicalDistribution.republican / 100) * 40;
      }

      // Education preference (20% weight)
      // Higher education level as proxy for better school systems
      score += (state.educationLevel / 100) * 20;

      return { state, score: Math.min(100, score) };
    });

    const sortedStates = scoredStates.sort((a, b) => b.score - a.score);
    setResults(sortedStates);
    setShowResults(true);
  };

  const resetCalculator = () => {
    setPreferences({
      income: 0,
      politicalStanding: '',
      educationPreference: '',
    });
    setResults([]);
    setShowResults(false);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-2xl p-8 border border-blue-200">
          <div className="mb-8">
            <h2 className="text-blue-900 mb-2">State Matching Calculator</h2>
            <p className="text-blue-700">
              Enter your preferences to find the best matching New England state for you.
            </p>
          </div>

          {!showResults ? (
            <div className="space-y-6">
              {/* Income Input */}
              <Card className="border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-900">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    Annual Income
                  </CardTitle>
                  <CardDescription>What is your household annual income?</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label htmlFor="income">Income ($)</Label>
                    <Input
                      id="income"
                      type="number"
                      step="5000"
                      min="0"
                      placeholder="e.g., 75000"
                      value={preferences.income || ''}
                      onChange={(e) =>
                        setPreferences({ ...preferences, income: Number(e.target.value) })
                      }
                      className="bg-white"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Political Standing */}
              <Card className="border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-900">
                    <Vote className="w-5 h-5 text-purple-600" />
                    Political Standing
                  </CardTitle>
                  <CardDescription>What is your political affiliation?</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label htmlFor="political">Political Preference</Label>
                    <Select
                      value={preferences.politicalStanding}
                      onValueChange={(value: 'democrat' | 'republican') =>
                        setPreferences({ ...preferences, politicalStanding: value })
                      }
                    >
                      <SelectTrigger id="political" className="bg-white">
                        <SelectValue placeholder="Select your political standing" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="democrat">Democrat</SelectItem>
                        <SelectItem value="republican">Republican</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Education Preference */}
              <Card className="border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-900">
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                    Education Preference
                  </CardTitle>
                  <CardDescription>
                    What type of school system do you prefer for primary and secondary education?
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label htmlFor="education">School Type</Label>
                    <Select
                      value={preferences.educationPreference}
                      onValueChange={(value: 'public' | 'private' | 'charter') =>
                        setPreferences({ ...preferences, educationPreference: value })
                      }
                    >
                      <SelectTrigger id="education" className="bg-white">
                        <SelectValue placeholder="Select education preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public School</SelectItem>
                        <SelectItem value="private">Private School</SelectItem>
                        <SelectItem value="charter">Charter School</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Calculate Button */}
              <div className="flex justify-center pt-4">
                <Button
                  onClick={calculateMatch}
                  disabled={
                    !preferences.income ||
                    !preferences.politicalStanding ||
                    !preferences.educationPreference
                  }
                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-6 text-lg"
                  size="lg"
                >
                  Calculate Best Match
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-blue-900">Your Best Matches</h3>
                <Button onClick={resetCalculator} variant="outline" className="border-blue-300">
                  Start Over
                </Button>
              </div>

              <div className="space-y-4">
                {results.map((result, index) => (
                  <Card
                    key={result.state.id}
                    className={`border-2 transition-all ${
                      index === 0
                        ? 'border-cyan-500 bg-cyan-50'
                        : index === 1
                        ? 'border-blue-400 bg-blue-50'
                        : index === 2
                        ? 'border-blue-300 bg-blue-50'
                        : 'border-blue-200'
                    }`}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-3 text-blue-900">
                          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white">
                            {index + 1}
                          </span>
                          <MapPin className="w-5 h-5 text-blue-600" />
                          {result.state.name}
                        </CardTitle>
                        <Badge
                          variant="secondary"
                          className={`text-lg px-4 py-1 ${
                            index === 0
                              ? 'bg-cyan-600 text-white'
                              : index === 1
                              ? 'bg-blue-500 text-white'
                              : 'bg-blue-400 text-white'
                          }`}
                        >
                          {result.score.toFixed(0)}% Match
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="text-blue-600 mb-1">Median Income</div>
                          <div className="text-blue-900">
                            ${result.state.medianIncome.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-blue-600 mb-1">Education Level</div>
                          <div className="text-blue-900">{result.state.educationLevel}%</div>
                        </div>
                        <div>
                          <div className="text-blue-600 mb-1">Political Lean</div>
                          <div className="text-blue-900">
                            {result.state.politicalDistribution.democrat >
                            result.state.politicalDistribution.republican
                              ? `D+${result.state.politicalDistribution.democrat}%`
                              : `R+${result.state.politicalDistribution.republican}%`}
                          </div>
                        </div>
                        <div>
                          <div className="text-blue-600 mb-1">Healthcare</div>
                          <div className="text-blue-900">{result.state.healthcareAccess}%</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
