export const USER = {
  name: "محمد",
  age: 24,
  weightStart: 95,
  weightGoal: 83,
  height: 183,
  targetCalories: 1850,
  targetProtein: 140,
  targetCarbs: 180,
  targetFat: 62,
  targetSteps: 10000,
  targetWaterCups: 8,
  medications: [
    {
      name: "Vildagliptin 50mg / Metformin 1000mg",
      dose: "morning",
      withMeal: "breakfast",
    },
    {
      name: "Vildagliptin 50mg / Metformin 1000mg",
      dose: "evening",
      withMeal: "dinner",
    },
  ],
} as const;
