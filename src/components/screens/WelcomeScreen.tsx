import { useState } from 'react';
import { User, Ruler, Weight, Activity } from 'lucide-react';
import { UserData } from '../../data/dietPlans';

interface WelcomeScreenProps {
  onNext: (data: Partial<UserData>) => void;
}

export function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [activityLevel, setActivityLevel] = useState('moderate');

  const handleSubmit = () => {
    if (age && height && weight) {
      onNext({
        gender,
        age: parseInt(age),
        height: parseInt(height),
        weight: parseInt(weight),
        activityLevel
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12 animate-float">
          <h1 className="text-5xl mb-4 glow-text">Generate Your Personalized Diet Plan</h1>
          <p className="text-xl text-muted-foreground">
            Answer a few questions and get a diet crafted for your body & goals.
          </p>
        </div>

        {/* Glowing Human Silhouette */}
        <div className="flex justify-center mb-12">
          <div className="relative w-48 h-72 glow-border-strong rounded-full bg-gradient-to-b from-primary/20 to-transparent flex items-center justify-center">
            <User className="w-32 h-32 text-primary animate-glow-pulse" strokeWidth={1.5} />
          </div>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Gender Selection */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="block mb-4 text-primary">Gender</label>
            <div className="flex gap-4">
              {['male', 'female', 'other'].map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={`flex-1 py-3 px-6 rounded-xl transition-all duration-300 ${
                    gender === g
                      ? 'bg-primary text-primary-foreground glow-border-strong'
                      : 'bg-muted/50 text-foreground glow-border hover:bg-muted'
                  }`}
                >
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Age */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <User className="w-5 h-5" />
              Age (years)
            </label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter your age"
              className="w-full bg-input-background border border-primary/30 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Height */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <Ruler className="w-5 h-5" />
              Height (cm)
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Enter your height"
              className="w-full bg-input-background border border-primary/30 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Weight */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <Weight className="w-5 h-5" />
              Weight (kg)
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Enter your weight"
              className="w-full bg-input-background border border-primary/30 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Activity Level */}
          <div className="glow-border rounded-2xl p-6 bg-card/50 backdrop-blur-sm">
            <label className="flex items-center gap-2 mb-4 text-primary">
              <Activity className="w-5 h-5" />
              Activity Level
            </label>
            <select
              value={activityLevel}
              onChange={(e) => setActivityLevel(e.target.value)}
              className="w-full bg-input-background border border-primary/30 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
            >
              <option value="sedentary">Sedentary (little or no exercise)</option>
              <option value="light">Light (1-3 days/week)</option>
              <option value="moderate">Moderate (3-5 days/week)</option>
              <option value="active">Active (6-7 days/week)</option>
              <option value="very-active">Very Active (intense daily)</option>
            </select>
          </div>

          {/* Next Button */}
          <button
            onClick={handleSubmit}
            disabled={!age || !height || !weight}
            className="w-full py-4 bg-black glow-border-strong rounded-xl text-primary hover:bg-primary/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed animate-glow-pulse"
          >
            Next Step →
          </button>
        </div>
      </div>
    </div>
  );
}
