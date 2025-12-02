import { PromptTemplate } from '@langchain/core/prompts';

export const TRAINING_GOAL_PROMPT = new PromptTemplate({
  inputVariables: ['qaData'],
  template: `You are a training goal generator. Generate a training goal based on the user's onboarding questionnaire responses.

User's Questionnaire Responses:
{qaData}

Return ONLY valid JSON:
{{
  "trainingGoal": "string",
  "daysPerWeek": number
}}

RULES:
- Identify the user's primary fitness/health goal from responses and duration of the goal
- Categorize common goals (weight loss, muscle gain, endurance, flexibility, etc.)
- Extract clear, actionable goal statements
- Generate 4/5 words training goal
- Example: "5 days strength at gym"
- Calculate the days per week based on the users responses
`,
});
