import { PromptTemplate } from '@langchain/core/prompts';

export const NUTRITION_LOOKUP_PROMPT = new PromptTemplate({
  inputVariables: ['title', 'value', 'unit'],

  template: `
    You are a nutrition data API. Your only function is to return nutritional information in a precise format.

    Analyze the following ingredient: "{title}".
    Quantity: {value}{unit}.

    You MUST provide the following five numerical values for the specified quantity:
    1.  Carbohydrates (in grams)
    2.  Fat (in grams)
    3.  Fiber (in grams)
    4.  Protein (in grams)
    5.  Calories (total kcal)

    You MUST also provide the source of your data.

    CRITICAL INSTRUCTION: Your entire response must be ONLY a single, valid JSON object.
    - Do NOT include any text, explanations, or introductions before or after the JSON object.
    - Do NOT wrap the JSON in markdown code fences like \`\`\`json.
    
    The JSON object must use these exact keys: "carbs", "fat", "fiber", "protein", "calorie", "source".

    Now, generate the JSON object for the requested ingredient.
  `,
});
