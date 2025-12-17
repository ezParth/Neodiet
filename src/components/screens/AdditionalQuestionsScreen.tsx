import { useState } from 'react';
import { Target, AlertCircle, XCircle, DollarSign, Utensils } from 'lucide-react';
import { UserData } from '../../data/dietPlans';

interface AdditionalQuestionsScreenProps {
  onNext: (data: Partial<UserData>) => void;
  onBack: () => void;
}

export function AdditionalQuestionsScreen({ onNext, onBack }: AdditionalQuestionsScreenProps) {
  const [goal, setGoal] = useState('');
  const [allergies, setAllergies] = useState('');
  const [dislikes, setDislikes] = useState('');
  const [calorieTarget, setCalorieTarget] = useState('');
  const [budget, setBudget] = useState('');
  const [mealFrequency, setMealFrequency] = useState('3');

  const handleSubmit = () => {
    if (goal && budget) {
      onNext({
        goal,
        allergies,
        dislikes,
        calorieTarget: calorieTarget ? parseInt(calorieTarget) : undefined,
        budget,
        mealFrequency: parseInt(mealFrequency)
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-4 glow-text">Help Us Fine-Tune Your Diet</h1>
          <p className="text-xl text-muted-foreground">
            Just a few more details to create your perfect plan.
          </p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Goal */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <Target className="w-5 h-5" />
              Primary Goal
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['Weight Loss', 'Weight Gain', 'Maintain', 'Muscle Gain'].map((g) => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`py-3 px-4 rounded-xl transition-all duration-300 ${
                    goal === g
                      ? 'bg-primary text-primary-foreground glow-border-strong'
                      : 'bg-muted/50 text-foreground glow-border hover:bg-muted'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Food Allergies */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <AlertCircle className="w-5 h-5" />
              Food Allergies (if any)
            </label>
            <input
              type="text"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              placeholder="e.g., nuts, dairy, gluten (leave empty if none)"
              className="w-full bg-input-background border border-primary/30 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Foods You Dislike */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <XCircle className="w-5 h-5" />
              Foods You Dislike
            </label>
            <input
              type="text"
              value={dislikes}
              onChange={(e) => setDislikes(e.target.value)}
              placeholder="e.g., broccoli, fish (leave empty if none)"
              className="w-full bg-input-background border border-primary/30 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Daily Calorie Target */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <Target className="w-5 h-5" />
              Daily Calorie Target (optional)
            </label>
            <input
              type="number"
              value={calorieTarget}
              onChange={(e) => setCalorieTarget(e.target.value)}
              placeholder="Leave empty for auto-calculation"
              className="w-full bg-input-background border border-primary/30 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Budget per day */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <DollarSign className="w-5 h-5" />
              Daily Budget
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['Low ($10-20)', 'Medium ($20-40)', 'High ($40+)'].map((b) => (
                <button
                  key={b}
                  onClick={() => setBudget(b)}
                  className={`py-3 px-4 rounded-xl transition-all duration-300 ${
                    budget === b
                      ? 'bg-primary text-primary-foreground glow-border-strong'
                      : 'bg-muted/50 text-foreground glow-border hover:bg-muted'
                  }`}
                >
                  {b.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Meal Frequency */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <Utensils className="w-5 h-5" />
              Meals Per Day
            </label>
            <div className="grid grid-cols-5 gap-3">
              {['2', '3', '4', '5', '6'].map((m) => (
                <button
                  key={m}
                  onClick={() => setMealFrequency(m)}
                  className={`py-3 px-4 rounded-xl transition-all duration-300 ${
                    mealFrequency === m
                      ? 'bg-primary text-primary-foreground glow-border-strong'
                      : 'bg-muted/50 text-foreground glow-border hover:bg-muted'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={onBack}
              className="flex-1 py-4 bg-muted/50 glow-border rounded-xl hover:bg-muted transition-all duration-300"
            >
              ← Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={!goal || !budget}
              className="flex-1 py-4 bg-black glow-border-strong rounded-xl text-primary hover:bg-primary/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed animate-glow-pulse"
            >
              Generate Diet Plan →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
