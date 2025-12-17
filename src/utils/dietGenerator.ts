import { UserProfile, DietPlan, dietPlans } from '../data/diets';

export function generateDiet(profile: UserProfile): DietPlan {
  // Create a key based on diet type and goal
  const key = `${profile.dietType}-${profile.goal}`;
  
  // Try to find an exact match
  if (dietPlans[key]) {
    return adjustDietForProfile(dietPlans[key], profile);
  }
  
  // Fallback matching logic
  if (profile.dietType === 'high-protein' && profile.goal === 'muscle-gain') {
    return adjustDietForProfile(dietPlans['high-protein-muscle-gain'], profile);
  }
  
  if (profile.dietType === 'keto' && profile.goal === 'weight-loss') {
    return adjustDietForProfile(dietPlans['keto-weight-loss'], profile);
  }
  
  if (profile.dietType === 'vegan' && profile.goal === 'weight-loss') {
    return adjustDietForProfile(dietPlans['vegan-weight-loss'], profile);
  }
  
  if (profile.dietType === 'vegetarian' && profile.goal === 'maintain') {
    return adjustDietForProfile(dietPlans['vegetarian-maintain'], profile);
  }
  
  if (profile.dietType === 'non-veg' && profile.goal === 'muscle-gain') {
    return adjustDietForProfile(dietPlans['non-veg-muscle-gain'], profile);
  }
  
  if (profile.dietType === 'low-carb' && profile.goal === 'weight-loss') {
    return adjustDietForProfile(dietPlans['low-carb-weight-loss'], profile);
  }
  
  if (profile.dietType === 'mediterranean' && profile.goal === 'maintain') {
    return adjustDietForProfile(dietPlans['mediterranean-maintain'], profile);
  }
  
  // Additional combinations
  if (profile.dietType === 'vegan' && profile.goal === 'muscle-gain') {
    return adjustDietForProfile(dietPlans['vegan-muscle-gain'], profile);
  }
  
  if (profile.dietType === 'keto' && profile.goal === 'maintain') {
    return adjustDietForProfile(dietPlans['keto-maintain'], profile);
  }
  
  if (profile.dietType === 'high-protein' && profile.goal === 'weight-loss') {
    return adjustDietForProfile(dietPlans['high-protein-weight-loss'], profile);
  }
  
  // Default fallback - use the first available plan and adjust
  const defaultKey = Object.keys(dietPlans)[0];
  return adjustDietForProfile(dietPlans[defaultKey], profile);
}

function adjustDietForProfile(basePlan: DietPlan, profile: UserProfile): DietPlan {
  // Calculate TDEE (Total Daily Energy Expenditure)
  const bmr = calculateBMR(profile.weight, profile.height, profile.age, profile.gender);
  const activityMultiplier = getActivityMultiplier(profile.activityLevel);
  let tdee = bmr * activityMultiplier;
  
  // Adjust based on goal
  if (profile.goal === 'weight-loss') {
    tdee -= 500; // 500 calorie deficit
  } else if (profile.goal === 'muscle-gain') {
    tdee += 300; // 300 calorie surplus
  } else if (profile.goal === 'weight-gain') {
    tdee += 500; // 500 calorie surplus
  }
  
  // Use target calories if provided
  const targetCalories = profile.targetCalories ? parseInt(profile.targetCalories) : Math.round(tdee);
  
  // Calculate adjustment ratio
  const ratio = targetCalories / basePlan.dailyCalories;
  
  // Adjust the plan
  return {
    dailyCalories: targetCalories,
    protein: Math.round(basePlan.protein * ratio),
    carbs: Math.round(basePlan.carbs * ratio),
    fats: Math.round(basePlan.fats * ratio),
    water: basePlan.water,
    meals: basePlan.meals.map(meal => ({
      ...meal,
      calories: Math.round(meal.calories * ratio)
    })),
    supplements: basePlan.supplements
  };
}

function calculateBMR(weight: number, height: number, age: number, gender: string): number {
  // Mifflin-St Jeor Equation
  if (gender.toLowerCase() === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

function getActivityMultiplier(activityLevel: string): number {
  const multipliers: Record<string, number> = {
    'sedentary': 1.2,
    'light': 1.375,
    'moderate': 1.55,
    'active': 1.725,
    'very-active': 1.9
  };
  
  return multipliers[activityLevel] || 1.55;
}
