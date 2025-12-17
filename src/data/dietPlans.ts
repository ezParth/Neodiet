export interface Meal {
  name: string;
  time: string;
  foods: string[];
  calories: number;
}

export interface DietPlan {
  dailyCalories: number;
  protein: number;
  carbs: number;
  fats: number;
  water: string;
  meals: Meal[];
  supplements?: string[];
}

export interface UserData {
  gender: string;
  age: number;
  height: number;
  weight: number;
  activityLevel: string;
  dietType: string;
  goal: string;
  allergies: string;
  dislikes: string;
  calorieTarget?: number;
  budget: string;
  mealFrequency: number;
}

export const dietPlans: Record<string, DietPlan> = {
  // Male, 22, 170cm, 65kg, moderate, muscle gain, high-protein
  'male-muscle-high-protein': {
    dailyCalories: 2500,
    protein: 160,
    carbs: 260,
    fats: 70,
    water: '3-3.5 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:00 AM',
        foods: ['4 egg omelette', '1 bowl oats with honey', '1 banana'],
        calories: 650
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        foods: ['150g grilled chicken', '1 cup rice', 'Mixed veggies'],
        calories: 700
      },
      {
        name: 'Snack',
        time: '4:30 PM',
        foods: ['Peanut butter sandwich', 'Whey protein shake'],
        calories: 400
      },
      {
        name: 'Dinner',
        time: '8:00 PM',
        foods: ['Fish or paneer (120-150g)', 'Veggies', '2 rotis'],
        calories: 600
      }
    ],
    supplements: ['Creatine 3g', 'Omega-3', 'Multivitamin']
  },

  // Female, 25, 165cm, 58kg, moderate, weight loss, keto
  'female-weightloss-keto': {
    dailyCalories: 1600,
    protein: 100,
    carbs: 50,
    fats: 110,
    water: '2.5-3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '9:00 AM',
        foods: ['3 egg scramble with cheese', 'Avocado (1/2)', 'Bulletproof coffee'],
        calories: 450
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        foods: ['Grilled salmon 120g', 'Cauliflower rice', 'Spinach salad with olive oil'],
        calories: 500
      },
      {
        name: 'Snack',
        time: '4:00 PM',
        foods: ['Handful of almonds', 'Celery with cream cheese'],
        calories: 250
      },
      {
        name: 'Dinner',
        time: '7:30 PM',
        foods: ['Chicken thighs 150g', 'Zucchini noodles', 'Broccoli with butter'],
        calories: 400
      }
    ],
    supplements: ['MCT Oil', 'Electrolytes', 'Vitamin D']
  },

  // Male, 30, 180cm, 85kg, sedentary, weight loss, low-carb
  'male-weightloss-lowcarb': {
    dailyCalories: 1800,
    protein: 140,
    carbs: 100,
    fats: 70,
    water: '3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:00 AM',
        foods: ['3 egg white omelette', '2 whole wheat toast', 'Greek yogurt'],
        calories: 400
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        foods: ['Grilled chicken breast 150g', 'Quinoa 1/2 cup', 'Large mixed salad'],
        calories: 550
      },
      {
        name: 'Snack',
        time: '4:00 PM',
        foods: ['Protein shake', 'Apple'],
        calories: 250
      },
      {
        name: 'Dinner',
        time: '7:00 PM',
        foods: ['Grilled fish 150g', 'Steamed vegetables', 'Small sweet potato'],
        calories: 450
      },
      {
        name: 'Evening Snack',
        time: '9:00 PM',
        foods: ['Cottage cheese with cucumber'],
        calories: 150
      }
    ],
    supplements: ['Omega-3', 'Multivitamin']
  },

  // Female, 28, 160cm, 52kg, active, muscle gain, high-protein
  'female-muscle-high-protein': {
    dailyCalories: 2100,
    protein: 130,
    carbs: 220,
    fats: 60,
    water: '2.5-3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '7:30 AM',
        foods: ['3 whole eggs + 2 whites', 'Oatmeal with berries', 'Almond butter'],
        calories: 550
      },
      {
        name: 'Lunch',
        time: '12:30 PM',
        foods: ['Turkey breast 130g', 'Brown rice', 'Roasted vegetables'],
        calories: 600
      },
      {
        name: 'Pre-Workout',
        time: '3:30 PM',
        foods: ['Banana', 'Rice cakes with honey'],
        calories: 250
      },
      {
        name: 'Post-Workout',
        time: '6:00 PM',
        foods: ['Whey protein shake', 'Sweet potato'],
        calories: 350
      },
      {
        name: 'Dinner',
        time: '8:30 PM',
        foods: ['Lean beef 100g', 'Quinoa', 'Green beans'],
        calories: 450
      }
    ],
    supplements: ['Whey Protein', 'BCAAs', 'Creatine 3g']
  },

  // Male, 35, 175cm, 90kg, moderate, maintain, mediterranean
  'male-maintain-mediterranean': {
    dailyCalories: 2300,
    protein: 115,
    carbs: 260,
    fats: 90,
    water: '3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:00 AM',
        foods: ['Greek yogurt with honey', 'Whole grain toast', 'Mixed berries', 'Walnuts'],
        calories: 500
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        foods: ['Grilled fish 150g', 'Whole wheat pasta', 'Tomato & olive salad', 'Olive oil drizzle'],
        calories: 650
      },
      {
        name: 'Snack',
        time: '4:30 PM',
        foods: ['Hummus with veggie sticks', 'Handful of almonds'],
        calories: 300
      },
      {
        name: 'Dinner',
        time: '7:30 PM',
        foods: ['Chicken kebabs', 'Tabbouleh', 'Grilled eggplant', 'Feta cheese'],
        calories: 600
      },
      {
        name: 'Evening',
        time: '9:00 PM',
        foods: ['Fresh fruit salad'],
        calories: 150
      }
    ],
    supplements: ['Omega-3', 'Vitamin D']
  },

  // Female, 22, 168cm, 70kg, moderate, weight loss, vegan
  'female-weightloss-vegan': {
    dailyCalories: 1700,
    protein: 85,
    carbs: 190,
    fats: 60,
    water: '2.5-3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:00 AM',
        foods: ['Overnight oats with chia seeds', 'Almond milk', 'Mixed berries', 'Hemp seeds'],
        calories: 400
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        foods: ['Chickpea curry', 'Brown rice', 'Spinach salad'],
        calories: 550
      },
      {
        name: 'Snack',
        time: '4:00 PM',
        foods: ['Protein smoothie (pea protein)', 'Banana'],
        calories: 300
      },
      {
        name: 'Dinner',
        time: '7:30 PM',
        foods: ['Tofu stir-fry 150g', 'Quinoa', 'Mixed vegetables', 'Tahini dressing'],
        calories: 450
      }
    ],
    supplements: ['B12', 'Vegan Protein', 'Iron', 'Vitamin D']
  },

  // Male, 40, 172cm, 78kg, light activity, weight loss, vegetarian
  'male-weightloss-vegetarian': {
    dailyCalories: 1900,
    protein: 95,
    carbs: 210,
    fats: 60,
    water: '3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '7:30 AM',
        foods: ['Paneer scramble', 'Whole wheat toast', 'Fresh orange juice'],
        calories: 450
      },
      {
        name: 'Lunch',
        time: '12:30 PM',
        foods: ['Dal (lentils)', 'Brown rice', 'Mixed vegetable curry', '1 roti'],
        calories: 550
      },
      {
        name: 'Snack',
        time: '4:00 PM',
        foods: ['Greek yogurt', 'Handful of nuts'],
        calories: 250
      },
      {
        name: 'Dinner',
        time: '7:30 PM',
        foods: ['Chickpea salad', 'Grilled paneer 100g', 'Quinoa', 'Cucumber raita'],
        calories: 500
      },
      {
        name: 'Evening',
        time: '9:00 PM',
        foods: ['Herbal tea', 'Small fruit'],
        calories: 100
      }
    ],
    supplements: ['Multivitamin', 'Vitamin B12']
  },

  // Female, 32, 158cm, 62kg, very active, maintain, non-vegetarian
  'female-maintain-nonveg': {
    dailyCalories: 2200,
    protein: 120,
    carbs: 250,
    fats: 70,
    water: '3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '7:00 AM',
        foods: ['Scrambled eggs (3)', 'Whole grain toast', 'Avocado', 'Fresh juice'],
        calories: 500
      },
      {
        name: 'Mid-Morning',
        time: '10:00 AM',
        foods: ['Protein bar', 'Coffee'],
        calories: 250
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        foods: ['Grilled chicken 130g', 'Sweet potato', 'Large salad', 'Olive oil dressing'],
        calories: 600
      },
      {
        name: 'Pre-Workout',
        time: '4:00 PM',
        foods: ['Banana', 'Handful of dates'],
        calories: 200
      },
      {
        name: 'Post-Workout',
        time: '6:30 PM',
        foods: ['Protein shake', 'Rice cakes'],
        calories: 300
      },
      {
        name: 'Dinner',
        time: '8:00 PM',
        foods: ['Baked fish 140g', 'Quinoa', 'Roasted vegetables'],
        calories: 450
      }
    ],
    supplements: ['Omega-3', 'Multivitamin']
  },

  // Male, 26, 183cm, 72kg, very active, muscle gain, non-vegetarian
  'male-muscle-nonveg': {
    dailyCalories: 2800,
    protein: 180,
    carbs: 310,
    fats: 80,
    water: '3.5-4 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '7:00 AM',
        foods: ['5 whole eggs', 'Oatmeal with protein powder', 'Banana', 'Orange juice'],
        calories: 750
      },
      {
        name: 'Mid-Morning',
        time: '10:00 AM',
        foods: ['Chicken breast 100g', 'Rice cakes', 'Peanut butter'],
        calories: 450
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        foods: ['Lean beef 150g', 'Jasmine rice', 'Mixed vegetables', 'Sweet potato'],
        calories: 750
      },
      {
        name: 'Pre-Workout',
        time: '4:00 PM',
        foods: ['Whey protein shake', 'Banana', 'Rice'],
        calories: 400
      },
      {
        name: 'Post-Workout',
        time: '6:30 PM',
        foods: ['Chicken breast 120g', 'White rice', 'Simple carbs'],
        calories: 500
      },
      {
        name: 'Dinner',
        time: '9:00 PM',
        foods: ['Salmon 150g', 'Quinoa', 'Asparagus', 'Avocado'],
        calories: 550
      }
    ],
    supplements: ['Whey Protein', 'Creatine 5g', 'BCAAs', 'Pre-Workout']
  }
};

export function generateDietPlan(userData: UserData): DietPlan {
  // Create a key based on user data
  const key = `${userData.gender.toLowerCase()}-${userData.goal.toLowerCase().replace(/ /g, '')}-${userData.dietType.toLowerCase().replace(/-/g, '')}`;
  
  // Try to find exact match
  if (dietPlans[key]) {
    return dietPlans[key];
  }
  
  // Fallback logic based on goal and diet type
  const fallbackKeys = Object.keys(dietPlans);
  
  // Try to match goal first
  const goalMatch = fallbackKeys.find(k => 
    k.includes(userData.goal.toLowerCase().replace(/ /g, ''))
  );
  
  if (goalMatch) {
    return dietPlans[goalMatch];
  }
  
  // Default fallback
  return dietPlans['male-muscle-high-protein'];
}
