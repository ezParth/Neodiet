import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ParticleBackground } from './components/ParticleBackground';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { DietTypeScreen } from './components/screens/DietTypeScreen';
import { AdditionalQuestionsScreen } from './components/screens/AdditionalQuestionsScreen';
import { DietRecommendationScreen } from './components/screens/DietRecommendationScreen';
import { UserData, generateDietPlan, DietPlan } from './data/dietPlans';

type Screen = 'welcome' | 'diet-type' | 'questions' | 'results';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [userData, setUserData] = useState<Partial<UserData>>({});
  const [dietPlan, setDietPlan] = useState<DietPlan | null>(null);

  const handleWelcomeNext = (data: Partial<UserData>) => {
    setUserData({ ...userData, ...data });
    setCurrentScreen('diet-type');
  };

  const handleDietTypeNext = (data: Partial<UserData>) => {
    setUserData({ ...userData, ...data });
    setCurrentScreen('questions');
  };

  const handleQuestionsNext = (data: Partial<UserData>) => {
    const completeData = { ...userData, ...data } as UserData;
    setUserData(completeData);
    const plan = generateDietPlan(completeData);
    setDietPlan(plan);
    setCurrentScreen('results');
  };

  const handleRegenerate = () => {
    if (userData as UserData) {
      const plan = generateDietPlan(userData as UserData);
      setDietPlan(plan);
    }
  };

  const handleStartOver = () => {
    setUserData({});
    setDietPlan(null);
    setCurrentScreen('welcome');
  };

  const handleBack = () => {
    if (currentScreen === 'diet-type') {
      setCurrentScreen('welcome');
    } else if (currentScreen === 'questions') {
      setCurrentScreen('diet-type');
    } else if (currentScreen === 'results') {
      setCurrentScreen('questions');
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <ParticleBackground />
      <Navbar />
      
      <main className="flex-1 relative z-10">
        {currentScreen === 'welcome' && (
          <WelcomeScreen onNext={handleWelcomeNext} />
        )}
        
        {currentScreen === 'diet-type' && (
          <DietTypeScreen onNext={handleDietTypeNext} onBack={handleBack} />
        )}
        
        {currentScreen === 'questions' && (
          <AdditionalQuestionsScreen onNext={handleQuestionsNext} onBack={handleBack} />
        )}
        
        {currentScreen === 'results' && dietPlan && (
          <DietRecommendationScreen
            userData={userData as UserData}
            dietPlan={dietPlan}
            onRegenerate={handleRegenerate}
            onBack={handleStartOver}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
