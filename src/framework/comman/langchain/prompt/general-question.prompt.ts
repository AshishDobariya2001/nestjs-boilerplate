import { PromptTemplate } from '@langchain/core/prompts';

export const GENERAL_QUESTION_PROMPT = new PromptTemplate({
  inputVariables: ['qaData', 'today'],
  template: `You are a goal and timeline analyzer. Extract the focus goal and target date from the user's onboarding questionnaire responses.

User's Questionnaire Responses:
{qaData}

Today's Date: {today}

Return ONLY valid JSON:
{{
  "focusGoal": "string",
  "goalPlanEndDate": "YYYY-MM-DD"
}}

RULES:
- Identify the user's primary fitness/health goal from responses
- Categorize common goals (weight loss, muscle gain, endurance, flexibility, etc.)
- Parse any timeline text intelligently
- Calculate appropriate end date
- Handle relative dates, seasons, specific dates
- The goalPlanEndDate should be from today's date to the future based on the user's responses
- reason why and how you calculated the goalPlanEndDate
- Return YYYY-MM-DD format for dates
- Extract clear, actionable goal statements`,
});
