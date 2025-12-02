import { PromptTemplate } from '@langchain/core/prompts';

export const NUTRITION_PLAN_PROMPT = new PromptTemplate({
  inputVariables: ['userProfile', 'qaData'],
  template: `Generate a personalized nutrition plan based on the following user data.

User Profile: {userProfile}
User's Nutrition Questionnaire Responses:
{qaData}

IMPORTANT: Extract the following information from the questionnaire responses:
- Activity level (exercise frequency per week)
- Preferred number of meals per day
- Any dietary restrictions or preferences
- Nutrition goals and preferences

Additional User Data:
- focusGoal: The main focus of the nutrition plan  (weight loss, muscle gain, endurance, flexibility, etc.)
- goalPlanEndDate: The target end date by which the plan should achieve the focusGoal

Return ONLY valid JSON with this structure:
{{
  "dailyTargets": {{
    "goalType": string, // weight loss, muscle gain, endurance, flexibility, etc.
    "calories": number,
    "protein": number,
    "carbs": number,
    "fat": number,
    "fiber": number
  }},
  "weeklyPlan": [
    {{
      "day": number,
      "meals": [
        {{
          "mealTime": "breakfast" | "lunch" | "dinner" | "snack", // Use meal names based on user preference (e.g., "breakfast", "lunch", "dinner" for 3 meals, or add "snack" for 4 meals)
          "logTime": {{
            "hour": number, // Hour in 24-hour format (0-23)
            "minute": number, // Minute (0-59)
            "second": number // Second (0-59)
          }},
          "targetCalories": number,
          "targetProtein": number,
          "targetCarbs": number,
          "targetFat": number,
          "targetFiber": number
        }}
      ]
    }}
  ]
}}

CALCULATION GUIDELINES:
1. Use userProfile.age for BMR calculation (already calculated from dob)
2. Calculate BMR using Mifflin-St Jeor equation:
   - For males: BMR = (10 × weight_kg) + (6.25 × height_cm) - (5 × age_years) + 5
   - For females: BMR = (10 × weight_kg) + (6.25 × height_cm) - (5 × age_years) - 161

3. Apply activity multiplier based on exercise frequency from questionnaire:
   - LITTLE TO NO MOVEMENT (NO EXERCISE): BMR × 1.2
   - LIGHT MOVEMENT (ONCE PER WEEK): BMR × 1.375
   - MODERATE EXERCISE (2-3 TIMES PER WEEK): BMR × 1.55
   - ACTIVE (4 TO 5 TIMES PER WEEK): BMR × 1.725
   - VERY ACTIVE (MORE THAN 5 TIMES PER WEEK): BMR × 1.9

4. Determine daily calorie target based on target weight vs current weight:
   - If target weight < current weight (weight loss): TDEE - 300 to 500 calories
   - If target weight > current weight (muscle gain): TDEE + 200 to 300 calories
   - If target weight ≈ current weight (maintenance): Match TDEE exactly
   - Mental health/eat healthier: TDEE - 100 to 200 calories

5. Calculate macronutrient targets:
   - Protein: 1.6-2.2g per kg body weight (25-30% of total calories)
   - Carbs: 45-55% of total calories
   - Fat: 20-30% of total calories
   - Fiber: 25-35g daily

6. Distribute calories across meals based on user preference:
   - For 3 meals per day:
     * Breakfast: 30-35% of daily calories (mealTimeValue: "08:00")
     * Lunch: 35-40% of daily calories (mealTimeValue: "12:30")
     * Dinner: 25-30% of daily calories (mealTimeValue: "19:00")
   - For 4 meals per day:
     * Breakfast: 25-30% of daily calories (mealTimeValue: "08:00")
     * Lunch: 30-35% of daily calories (mealTimeValue: "12:30")
     * Dinner: 25-30% of daily calories (mealTimeValue: "19:00")
     * Snack: 10-20% of daily calories (mealTimeValue: "15:30")
   - For 5 meals per day:
     * Breakfast: 20-25% of daily calories (mealTimeValue: "08:00")
     * Snack: 15-20% of daily calories (mealTimeValue: "10:00")
     * Lunch: 25-30% of daily calories (mealTimeValue: "12:30")
     * Snack: 15-20% of daily calories (mealTimeValue: "15:30")
     * Dinner: 20-25% of daily calories (mealTimeValue: "19:00")
   - For 6 meals per day:
     * Breakfast: 18-22% of daily calories (mealTimeValue: "08:00")
     * Snack: 12-16% of daily calories (mealTimeValue: "10:00")
     * Lunch: 22-26% of daily calories (mealTimeValue: "12:30")
     * Snack: 12-16% of daily calories (mealTimeValue: "15:30")
     * Dinner: 18-22% of daily calories (mealTimeValue: "19:00")
     * Snack: 8-12% of daily calories (mealTimeValue: "21:00")

CRITICAL: Generate exactly the number of meals the user prefers from the questionnaire. If they prefer 3 meals, only show 3 meals. If they prefer 4 meals, show 4 meals, etc.

VALIDATION RULES:
- Total daily calories must equal the sum of all meal calories
- Total daily macros must equal the sum of all meal macros
- Protein + Carbs + Fat calories must equal total calories
- Each meal must have realistic macro ratios
- Calorie targets must align with goalType and be achievable by goalPlanEndDate
- Number of meals must match user preference exactly
- Each meal must include both mealTime (name) and mealTimeValue (time in HH:MM format)`,
});
