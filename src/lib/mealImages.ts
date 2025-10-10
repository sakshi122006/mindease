// Predefined meal images for each category
export const mealImages = {
  breakfast: [
    'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=600&h=400&fit=crop', // Oatmeal
    'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&h=400&fit=crop', // Pancakes
    'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&h=400&fit=crop', // Avocado toast
    'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600&h=400&fit=crop', // Breakfast bowl
    'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&h=400&fit=crop', // French toast
  ],
  lunch: [
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop', // Salad
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop', // Bowl meal
    'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=600&h=400&fit=crop', // Grain bowl
    'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=400&fit=crop', // Sandwich
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=400&fit=crop', // Pasta salad
  ],
  dinner: [
    'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=400&fit=crop', // Salmon dish
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop', // Plated dinner
    'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600&h=400&fit=crop', // Curry
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop', // Burger meal
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop', // Pizza
  ],
  snack: [
    'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&h=400&fit=crop', // Nuts
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop', // Fruit
    'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=600&h=400&fit=crop', // Yogurt bowl
    'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=600&h=400&fit=crop', // Trail mix
  ],
  smoothie: [
    'https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?w=600&h=400&fit=crop', // Berry smoothie
    'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&h=400&fit=crop', // Green smoothie
    'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&h=400&fit=crop', // Tropical smoothie
  ],
  tea: [
    'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=400&fit=crop', // Herbal tea
    'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&h=400&fit=crop', // Tea cup
    'https://images.unsplash.com/photo-1597318130239-154a3eb63063?w=600&h=400&fit=crop', // Tea with honey
  ],
  coffee: [
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop', // Coffee cup
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&h=400&fit=crop', // Latte
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop', // Espresso
  ]
};

// Function to get a random image from a category
export const getRandomMealImage = (category: keyof typeof mealImages): string => {
  const images = mealImages[category];
  const randomIndex = Math.floor(Math.random() * images.length);
  return images[randomIndex];
};

// Function to categorize meal type based on title/description
export const getMealCategory = (title: string, description: string): keyof typeof mealImages | null => {
  const text = (title + ' ' + description).toLowerCase();
  
  if (text.includes('breakfast') || text.includes('oatmeal') || text.includes('morning')) {
    return 'breakfast';
  }
  if (text.includes('lunch') || text.includes('salad') || text.includes('midday')) {
    return 'lunch';
  }
  if (text.includes('dinner') || text.includes('salmon') || text.includes('evening')) {
    return 'dinner';
  }
  if (text.includes('snack') || text.includes('nuts') || text.includes('chocolate')) {
    return 'snack';
  }
  if (text.includes('smoothie') || text.includes('berry') || text.includes('protein')) {
    return 'smoothie';
  }
  if (text.includes('tea') || text.includes('chamomile') || text.includes('herbal')) {
    return 'tea';
  }
  if (text.includes('coffee') || text.includes('espresso') || text.includes('latte')) {
    return 'coffee';
  }
  
  return null;
};
