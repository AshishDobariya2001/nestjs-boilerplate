import { PromptTemplate } from '@langchain/core/prompts';

export const MINDSET_PROMPT = new PromptTemplate({
  inputVariables: ['stress', 'anxiety', 'energy'],
  template: `
Generate a short motivational quote (10–20 words) based on:
- Stress: {stress}
- Anxiety: {anxiety}
- Energy: {energy}

Rules:
- If stress or anxiety is "severe": Provide calming support, deep breathing reminders, and emotional strength.
- If stress or anxiety is "moderate": Offer encouragement and self-assurance for managing the situation.
- If stress and anxiety are "mild": Keep tone positive and reinforcing good state of mind.

- If energy is "severe": Motivate to take action and channel it positively.
- If energy is "moderate": Encourage balanced focus and sustained momentum.
- If energy is "mild": Suggest rest, recharge, and small positive steps.

Only output the motivational quote. Do not include explanations or formatting.
`.trim(),
});
