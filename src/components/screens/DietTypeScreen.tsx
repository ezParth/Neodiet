import { useState } from 'react';
import { Leaf, Drumstick, Carrot, Fish, TrendingDown, Dumbbell, Globe, Settings } from 'lucide-react';
import { UserData } from '../../data/dietPlans';

interface DietTypeScreenProps {
  onNext: (data: Partial<UserData>) => void;
  onBack: () => void;
}

const dietOptions = [
  { id: 'keto', name: 'Keto', icon: TrendingDown, desc: 'High fat, very low carb' },
  { id: 'vegan', name: 'Vegan', icon: Leaf, desc: 'Plant-based only' },
  { id: 'non-vegetarian', name: 'Non-Vegetarian', icon: Drumstick, desc: 'Includes meat & fish' },
  { id: 'vegetarian', name: 'Vegetarian', icon: Carrot, desc: 'No meat, includes dairy' },
  { id: 'low-carb', name: 'Low-Carb', icon: TrendingDown, desc: 'Reduced carbohydrates' },
  { id: 'high-protein', name: 'High-Protein', icon: Dumbbell, desc: 'Emphasis on protein' },
  { id: 'mediterranean', name: 'Mediterranean', icon: Fish, desc: 'Heart-healthy diet' },
  { id: 'custom', name: 'Custom Diet', icon: Settings, desc: 'Build your own' }
];

export function DietTypeScreen({ onNext, onBack }: DietTypeScreenProps) {
  const [selected, setSelected] = useState('');

  const handleSubmit = () => {
    if (selected) {
      onNext({ dietType: selected });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-4 glow-text">Choose Your Preferred Diet Style</h1>
          <p className="text-xl text-muted-foreground">
            We support multiple scientifically structured diets.
          </p>
        </div>

        {/* Diet Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dietOptions.map((diet) => {
            const Icon = diet.icon;
            const isSelected = selected === diet.id;
            
            return (
              <button
                key={diet.id}
                onClick={() => setSelected(diet.id)}
                className={`p-6 rounded-2xl transition-all duration-300 text-left ${
                  isSelected
                    ? 'bg-primary/20 glow-border-strong scale-105'
                    : 'bg-card/50 glow-border hover:bg-card/70 hover:scale-102'
                } backdrop-blur-sm`}
              >
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 ${
                  isSelected ? 'bg-primary/30' : 'bg-muted/30'
                }`}>
                  <Icon className={`w-8 h-8 ${isSelected ? 'text-primary' : 'text-foreground'}`} />
                </div>
                <h3 className={`mb-2 ${isSelected ? 'text-primary' : ''}`}>
                  {diet.name}
                </h3>
                <p className="text-sm text-muted-foreground">{diet.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="flex-1 py-4 bg-muted/50 glow-border rounded-xl hover:bg-muted transition-all duration-300"
          >
            ← Back
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selected}
            className="flex-1 py-4 bg-black glow-border-strong rounded-xl text-primary hover:bg-primary/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed animate-glow-pulse"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}
