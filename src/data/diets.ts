export interface Meal {
  name: string;
  time: string;
  items: string[];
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

export interface UserProfile {
  gender: string;
  age: number;
  height: number;
  weight: number;
  activityLevel: string;
  dietType: string;
  goal: string;
  allergies: string;
  dislikes: string;
  targetCalories: string;
  budget: string;
  mealFrequency: number;
}

// Hardcoded diet plans for different profiles
export const dietPlans: Record<string, DietPlan> = {
  'high-protein-muscle-gain': {
    dailyCalories: 2500,
    protein: 160,
    carbs: 260,
    fats: 70,
    water: '3-3.5 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:00 AM',
        items: ['4 egg omelette', '1 bowl oats with honey', '1 banana'],
        calories: 650
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        items: ['150g grilled chicken', '1 cup rice', 'Mixed veggies'],
        calories: 700
      },
      {
        name: 'Snack',
        time: '4:30 PM',
        items: ['Peanut butter sandwich', 'Whey protein shake'],
        calories: 400
      },
      {
        name: 'Dinner',
        time: '8:00 PM',
        items: ['Fish or paneer (120-150g)', 'Veggies', '2 rotis'],
        calories: 600
      }
    ],
    supplements: ['Creatine 3g', 'Omega-3', 'Multivitamin']
  },
  
  'keto-weight-loss': {
    dailyCalories: 1800,
    protein: 135,
    carbs: 45,
    fats: 140,
    water: '3-4 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:00 AM',
        items: ['3 eggs scrambled with butter', 'Avocado half', '2 bacon strips', 'Black coffee'],
        calories: 520
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        items: ['Grilled salmon 150g', 'Spinach salad with olive oil', 'Cheese 30g'],
        calories: 600
      },
      {
        name: 'Snack',
        time: '4:30 PM',
        items: ['Handful of almonds', 'String cheese'],
        calories: 250
      },
      {
        name: 'Dinner',
        time: '7:30 PM',
        items: ['Chicken thighs 150g', 'Broccoli with butter', 'Caesar salad'],
        calories: 430
      }
    ],
    supplements: ['MCT Oil', 'Electrolytes', 'Vitamin D']
  },

  'vegan-weight-loss': {
    dailyCalories: 1600,
    protein: 80,
    carbs: 200,
    fats: 50,
    water: '2.5-3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '7:30 AM',
        items: ['Overnight oats with chia seeds', 'Berries', 'Almond milk', '1 tbsp peanut butter'],
        calories: 400
      },
      {
        name: 'Lunch',
        time: '12:30 PM',
        items: ['Quinoa bowl with chickpeas', 'Mixed vegetables', 'Tahini dressing', 'Spinach'],
        calories: 500
      },
      {
        name: 'Snack',
        time: '4:00 PM',
        items: ['Apple with almond butter', 'Green smoothie'],
        calories: 280
      },
      {
        name: 'Dinner',
        time: '7:00 PM',
        items: ['Lentil curry', 'Brown rice 1 cup', 'Steamed broccoli'],
        calories: 420
      }
    ],
    supplements: ['B12', 'Iron', 'Omega-3 (algae-based)']
  },

  'vegetarian-maintain': {
    dailyCalories: 2000,
    protein: 100,
    carbs: 250,
    fats: 65,
    water: '2.5-3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:00 AM',
        items: ['Paneer paratha 2 pieces', 'Yogurt 1 cup', 'Mixed fruit salad'],
        calories: 550
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        items: ['Dal tadka', 'Jeera rice 1.5 cups', 'Mixed vegetables', 'Salad'],
        calories: 650
      },
      {
        name: 'Snack',
        time: '5:00 PM',
        items: ['Cheese sandwich', 'Masala chai'],
        calories: 300
      },
      {
        name: 'Dinner',
        time: '8:30 PM',
        items: ['Palak paneer', '2 rotis', 'Cucumber raita'],
        calories: 500
      }
    ],
    supplements: ['Multivitamin', 'Calcium']
  },

  'non-veg-muscle-gain': {
    dailyCalories: 2800,
    protein: 180,
    carbs: 300,
    fats: 85,
    water: '3.5-4 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '7:00 AM',
        items: ['5 egg whites + 2 whole eggs', 'Whole wheat toast 2 slices', 'Protein smoothie'],
        calories: 650
      },
      {
        name: 'Mid-Morning Snack',
        time: '10:00 AM',
        items: ['Greek yogurt with granola', 'Banana'],
        calories: 350
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        items: ['Grilled chicken breast 200g', 'Sweet potato 200g', 'Green beans', 'Quinoa 1 cup'],
        calories: 800
      },
      {
        name: 'Pre-Workout Snack',
        time: '4:30 PM',
        items: ['Turkey sandwich', 'Apple', 'Pre-workout supplement'],
        calories: 400
      },
      {
        name: 'Dinner',
        time: '8:00 PM',
        items: ['Beef steak 150g', 'Brown rice 1 cup', 'Asparagus', 'Salad with olive oil'],
        calories: 600
      }
    ],
    supplements: ['Whey Protein', 'Creatine 5g', 'BCAAs', 'Multivitamin']
  },

  'low-carb-weight-loss': {
    dailyCalories: 1700,
    protein: 130,
    carbs: 80,
    fats: 100,
    water: '3-3.5 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:00 AM',
        items: ['Greek yogurt with nuts', 'Berries', 'Chia seeds'],
        calories: 400
      },
      {
        name: 'Lunch',
        time: '12:30 PM',
        items: ['Grilled chicken salad', 'Avocado', 'Olive oil dressing', 'Feta cheese'],
        calories: 550
      },
      {
        name: 'Snack',
        time: '4:00 PM',
        items: ['Protein shake', 'Handful of walnuts'],
        calories: 300
      },
      {
        name: 'Dinner',
        time: '7:30 PM',
        items: ['Baked salmon 150g', 'Cauliflower rice', 'Roasted vegetables'],
        calories: 450
      }
    ],
    supplements: ['Fish Oil', 'Vitamin D', 'Magnesium']
  },

  'mediterranean-maintain': {
    dailyCalories: 2100,
    protein: 110,
    carbs: 230,
    fats: 80,
    water: '2.5-3 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:00 AM',
        items: ['Greek yogurt with honey', 'Whole grain toast', 'Tomatoes and olives', 'Orange juice'],
        calories: 500
      },
      {
        name: 'Lunch',
        time: '1:30 PM',
        items: ['Grilled fish 150g', 'Quinoa pilaf', 'Greek salad', 'Hummus'],
        calories: 700
      },
      {
        name: 'Snack',
        time: '5:00 PM',
        items: ['Fresh fruit', 'Handful of mixed nuts'],
        calories: 250
      },
      {
        name: 'Dinner',
        time: '8:00 PM',
        items: ['Chicken souvlaki', 'Roasted vegetables', 'Whole wheat pita', 'Tzatziki sauce'],
        calories: 650
      }
    ],
    supplements: ['Omega-3', 'Multivitamin']
  },

  'vegan-muscle-gain': {
    dailyCalories: 2600,
    protein: 140,
    carbs: 320,
    fats: 75,
    water: '3.5-4 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '7:30 AM',
        items: ['Tofu scramble with veggies', 'Whole grain toast 2 slices', 'Vegan protein smoothie'],
        calories: 650
      },
      {
        name: 'Mid-Morning Snack',
        time: '10:30 AM',
        items: ['Protein bar', 'Banana', 'Almond butter'],
        calories: 400
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        items: ['Tempeh stir-fry 200g', 'Brown rice 1.5 cups', 'Mixed vegetables', 'Tahini sauce'],
        calories: 750
      },
      {
        name: 'Snack',
        time: '4:30 PM',
        items: ['Chickpea salad sandwich', 'Protein shake'],
        calories: 450
      },
      {
        name: 'Dinner',
        time: '8:00 PM',
        items: ['Seitan 150g', 'Quinoa 1 cup', 'Roasted vegetables', 'Nutritional yeast'],
        calories: 550
      }
    ],
    supplements: ['Vegan Protein Powder', 'B12', 'Creatine', 'Iron', 'Omega-3 (algae)']
  },

  'keto-maintain': {
    dailyCalories: 2000,
    protein: 125,
    carbs: 50,
    fats: 155,
    water: '3-4 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '8:30 AM',
        items: ['Bulletproof coffee', '3 eggs with cheese', 'Avocado half', 'Bacon 3 strips'],
        calories: 600
      },
      {
        name: 'Lunch',
        time: '1:00 PM',
        items: ['Ribeye steak 150g', 'Cauliflower mash with butter', 'Spinach sautéed in olive oil'],
        calories: 700
      },
      {
        name: 'Snack',
        time: '4:30 PM',
        items: ['Macadamia nuts', 'Cheese cubes', 'Celery with cream cheese'],
        calories: 350
      },
      {
        name: 'Dinner',
        time: '7:30 PM',
        items: ['Pork chops 120g', 'Zucchini noodles', 'Caesar salad with extra parmesan'],
        calories: 550
      }
    ],
    supplements: ['MCT Oil', 'Electrolytes', 'Magnesium', 'Vitamin D']
  },

  'high-protein-weight-loss': {
    dailyCalories: 1900,
    protein: 150,
    carbs: 150,
    fats: 65,
    water: '3-3.5 L/day',
    meals: [
      {
        name: 'Breakfast',
        time: '7:30 AM',
        items: ['Protein pancakes (whey + egg whites)', 'Sugar-free syrup', 'Berries'],
        calories: 450
      },
      {
        name: 'Lunch',
        time: '12:30 PM',
        items: ['Grilled turkey breast 180g', 'Sweet potato 150g', 'Green salad', 'Balsamic dressing'],
        calories: 550
      },
      {
        name: 'Snack',
        time: '4:00 PM',
        items: ['Protein shake', 'Rice cake with tuna'],
        calories: 350
      },
      {
        name: 'Dinner',
        time: '7:30 PM',
        items: ['Baked cod 150g', 'Quinoa 3/4 cup', 'Steamed broccoli', 'Lemon'],
        calories: 450
      }
    ],
    supplements: ['Whey Protein', 'L-Carnitine', 'Green Tea Extract', 'Multivitamin']
  }
};
