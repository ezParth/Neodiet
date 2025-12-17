import { Download, RefreshCw, Droplets, Flame, Apple, Clock } from 'lucide-react';
import { UserData, DietPlan } from '../../data/dietPlans';

interface DietRecommendationScreenProps {
  userData: UserData;
  dietPlan: DietPlan;
  onRegenerate: () => void;
  onBack: () => void;
}

export function DietRecommendationScreen({ userData, dietPlan, onRegenerate, onBack }: DietRecommendationScreenProps) {
  const handleDownload = () => {
    alert('PDF download functionality would be implemented here!');
  };

  const macroPercentages = {
    protein: Math.round((dietPlan.protein * 4 / dietPlan.dailyCalories) * 100),
    carbs: Math.round((dietPlan.carbs * 4 / dietPlan.dailyCalories) * 100),
    fats: Math.round((dietPlan.fats * 9 / dietPlan.dailyCalories) * 100)
  };

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-4 glow-text">Your Personalized Diet Plan</h1>
          <p className="text-xl text-muted-foreground">
            Tailored specifically for {userData.gender}, {userData.age} years old • Goal: {userData.goal}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Overview */}
            <div className="glow-border rounded-2xl p-8 bg-card/50 backdrop-blur-sm">
              <h2 className="text-2xl mb-6 text-primary">Daily Overview</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 rounded-xl bg-primary/10 glow-border">
                  <Flame className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-3xl text-primary mb-1">{dietPlan.dailyCalories}</div>
                  <div className="text-sm text-muted-foreground">Calories</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-secondary/10 glow-border">
                  <div className="text-3xl text-secondary mb-1">{dietPlan.protein}g</div>
                  <div className="text-sm text-muted-foreground">Protein</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-accent/10 glow-border">
                  <div className="text-3xl text-accent mb-1">{dietPlan.carbs}g</div>
                  <div className="text-sm text-muted-foreground">Carbs</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-primary/10 glow-border">
                  <div className="text-3xl text-primary mb-1">{dietPlan.fats}g</div>
                  <div className="text-sm text-muted-foreground">Fats</div>
                </div>
              </div>

              {/* Macros Breakdown */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Protein</span>
                  <span>{macroPercentages.protein}%</span>
                </div>
                <div className="h-2 bg-muted/30 rounded-full overflow-hidden glow-border">
                  <div 
                    className="h-full bg-gradient-to-r from-secondary to-primary"
                    style={{ width: `${macroPercentages.protein}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span>Carbs</span>
                  <span>{macroPercentages.carbs}%</span>
                </div>
                <div className="h-2 bg-muted/30 rounded-full overflow-hidden glow-border">
                  <div 
                    className="h-full bg-gradient-to-r from-accent to-secondary"
                    style={{ width: `${macroPercentages.carbs}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span>Fats</span>
                  <span>{macroPercentages.fats}%</span>
                </div>
                <div className="h-2 bg-muted/30 rounded-full overflow-hidden glow-border">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: `${macroPercentages.fats}%` }}
                  />
                </div>
              </div>

              {/* Water Intake */}
              <div className="mt-6 p-4 rounded-xl bg-primary/5 glow-border flex items-center gap-4">
                <Droplets className="w-8 h-8 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">Water Intake</div>
                  <div className="text-xl text-primary">{dietPlan.water}</div>
                </div>
              </div>
            </div>

            {/* Meal Schedule */}
            <div className="glow-border rounded-2xl p-8 bg-card/50 backdrop-blur-sm">
              <h2 className="text-2xl mb-6 text-primary flex items-center gap-2">
                <Clock className="w-6 h-6" />
                Meal Schedule
              </h2>

              <div className="space-y-4">
                {dietPlan.meals.map((meal, index) => (
                  <div key={index} className="p-6 rounded-xl bg-muted/20 glow-border hover:bg-muted/30 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl text-primary mb-1">{meal.name}</h3>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {meal.time}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl text-secondary">{meal.calories}</div>
                        <div className="text-sm text-muted-foreground">kcal</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {meal.foods.map((food, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1 rounded-full bg-primary/10 text-sm glow-border text-foreground"
                        >
                          <Apple className="w-3 h-3 inline mr-1" />
                          {food}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Supplements */}
            {dietPlan.supplements && dietPlan.supplements.length > 0 && (
              <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
                <h3 className="text-xl mb-4 text-primary">Recommended Supplements (Optional)</h3>
                <div className="flex flex-wrap gap-2">
                  {dietPlan.supplements.map((supplement, i) => (
                    <span 
                      key={i}
                      className="px-4 py-2 rounded-full bg-secondary/10 glow-border text-foreground"
                    >
                      {supplement}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={onBack}
                className="flex-1 py-4 bg-muted/50 glow-border rounded-xl hover:bg-muted transition-all duration-300 flex items-center justify-center gap-2"
              >
                ← Start Over
              </button>
              <button
                onClick={handleDownload}
                className="flex-1 py-4 bg-secondary/20 glow-border-strong rounded-xl text-secondary hover:bg-secondary/30 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </button>
              <button
                onClick={onRegenerate}
                className="flex-1 py-4 bg-black glow-border-strong rounded-xl text-primary hover:bg-primary/10 transition-all duration-300 flex items-center justify-center gap-2 animate-glow-pulse"
              >
                <RefreshCw className="w-5 h-5" />
                Regenerate
              </button>
            </div>
          </div>

          {/* Sidebar - Progress Rings */}
          <div className="space-y-6">
            <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm sticky top-6">
              <h3 className="text-xl mb-6 text-primary">Daily Progress</h3>
              
              {/* Circular Progress for each macro */}
              <div className="space-y-8">
                <div className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-3">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-muted/30"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - macroPercentages.protein / 100)}`}
                        className="text-primary"
                        style={{
                          filter: 'drop-shadow(0 0 8px rgba(0, 255, 140, 0.5))'
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-2xl text-primary">{macroPercentages.protein}%</div>
                      <div className="text-xs text-muted-foreground">Protein</div>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">{dietPlan.protein}g / day</div>
                </div>

                <div className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-3">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-muted/30"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - macroPercentages.carbs / 100)}`}
                        className="text-secondary"
                        style={{
                          filter: 'drop-shadow(0 0 8px rgba(0, 199, 111, 0.5))'
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-2xl text-secondary">{macroPercentages.carbs}%</div>
                      <div className="text-xs text-muted-foreground">Carbs</div>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">{dietPlan.carbs}g / day</div>
                </div>

                <div className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-3">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-muted/30"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - macroPercentages.fats / 100)}`}
                        className="text-accent"
                        style={{
                          filter: 'drop-shadow(0 0 8px rgba(0, 255, 140, 0.5))'
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-2xl text-accent">{macroPercentages.fats}%</div>
                      <div className="text-xs text-muted-foreground">Fats</div>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">{dietPlan.fats}g / day</div>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-8 p-4 rounded-xl bg-primary/5 glow-border">
                <h4 className="text-sm text-primary mb-2">Diet Type</h4>
                <p className="text-foreground">{userData.dietType}</p>
              </div>
              
              <div className="mt-4 p-4 rounded-xl bg-primary/5 glow-border">
                <h4 className="text-sm text-primary mb-2">Activity Level</h4>
                <p className="text-foreground">{userData.activityLevel}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
