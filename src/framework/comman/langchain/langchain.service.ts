import { Injectable, Logger } from '@nestjs/common';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { PromptTemplate } from '@langchain/core/prompts';
import { RunnableSequence } from '@langchain/core/runnables';
import { StringOutputParser } from '@langchain/core/output_parsers';

@Injectable()
export class LangchainService {
  private readonly logger = new Logger(LangchainService.name);
  private readonly model: ChatGoogleGenerativeAI;

  constructor() {
    this.model = new ChatGoogleGenerativeAI({
      model: 'gemini-2.0-flash',
      apiKey: process.env.GEMINI_API_KEY,
      temperature: 0.1, // Lower temperature for consistent nutrition calculations
    });
  }

  async runGeminiChainWithPrompt(
    inputs: Record<string, any>,
    prompt: PromptTemplate,
  ): Promise<string> {
    try {
      const chain = RunnableSequence.from([
        prompt,
        this.model,
        new StringOutputParser(),
      ]);

      const response = await chain.invoke(inputs);
      this.logger.debug(`Gemini response: ${response}`);
      return response;
    } catch (error) {
      this.logger.error('Failed to run Gemini chain', error);
      throw new Error('LLM failed to generate a response');
    }
  }
}
