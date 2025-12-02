import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class EmbeddingService {
  private readonly logger = new Logger(EmbeddingService.name);

  async generateEmbedding(text: string): Promise<number[]> {
    try {
      return Promise.resolve(this.generateNutritionAwareHash(text));
    } catch (error) {
      this.logger.error('Failed to generate embedding', error);
      return Promise.resolve(this.generateDefaultEmbedding());
    }
  }

  private generateNutritionAwareHash(text: string): number[] {
    const normalizedText = text.toLowerCase().trim();
    const embedding = Array.from<number>({ length: 1536 }).fill(0);

    const nutritionValues = this.extractNutritionValues(normalizedText);

    this.setMealTimingWeights(embedding, normalizedText);

    this.setNutritionWeights(embedding, nutritionValues);

    this.setTextSimilarityWeights(embedding, normalizedText);

    return embedding;
  }

  private extractNutritionValues(text: string): {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  } {
    const calories = this.extractNumber(text, 'calories') || 0;
    const protein = this.extractNumber(text, 'protein') || 0;
    const carbs =
      this.extractNumber(text, 'carbs') ||
      this.extractNumber(text, 'carbohydrate') ||
      0;
    const fat = this.extractNumber(text, 'fat') || 0;
    const fiber = this.extractNumber(text, 'fiber') || 0;

    return { calories, protein, carbs, fat, fiber };
  }

  private extractNumber(text: string, keyword: string): number | null {
    const regex = new RegExp(`${keyword}\\s*(\\d+(?:\\.\\d+)?)`, 'i');
    const match = text.match(regex);
    return match ? parseFloat(match[1]) : null;
  }

  private setMealTimingWeights(embedding: number[], text: string): void {
    if (text.includes('breakfast')) {
      embedding[0] = 0.8;
      embedding[1] = 0.6;
      embedding[2] = 0.4;
    } else if (text.includes('lunch')) {
      embedding[3] = 0.8;
      embedding[4] = 0.6;
      embedding[5] = 0.4;
    } else if (text.includes('dinner')) {
      embedding[6] = 0.8;
      embedding[7] = 0.6;
      embedding[8] = 0.4;
    } else if (text.includes('snack')) {
      embedding[9] = 0.8;
      embedding[10] = 0.6;
      embedding[11] = 0.4;
    }
  }

  private setNutritionWeights(
    embedding: number[],
    nutrition: {
      calories: number;
      protein: number;
      carbs: number;
      fat: number;
      fiber: number;
    },
  ): void {
    const calorieWeight = Math.min(nutrition.calories / 1000, 1);
    embedding[100] = calorieWeight;
    embedding[101] = calorieWeight * 0.8;

    const proteinWeight = Math.min(nutrition.protein / 50, 1);
    embedding[102] = proteinWeight;
    embedding[103] = proteinWeight * 0.8;

    const carbsWeight = Math.min(nutrition.carbs / 100, 1);
    embedding[104] = carbsWeight;
    embedding[105] = carbsWeight * 0.8;

    const fatWeight = Math.min(nutrition.fat / 50, 1);
    embedding[106] = fatWeight;
    embedding[107] = fatWeight * 0.8;

    const fiberWeight = Math.min(nutrition.fiber / 30, 1);
    embedding[108] = fiberWeight;
    embedding[109] = fiberWeight * 0.8;
  }

  private setTextSimilarityWeights(embedding: number[], text: string): void {
    const words = text.split(/\s+/);
    words.forEach((word, index) => {
      if (index < 100) {
        const hash = this.simpleHash(word);
        const position = (hash % 200) + 200;
        const value = ((hash % 200) - 100) / 100;
        embedding[position] = value;
      }
    });
  }

  private simpleHash(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
  }

  calculateSimilarity(embedding1: number[], embedding2: number[]): number {
    if (embedding1.length !== embedding2.length) {
      throw new Error('Embedding dimensions must match');
    }

    const dotProduct = embedding1.reduce(
      (sum, val, i) => sum + val * embedding2[i],
      0,
    );
    const magnitudes = [embedding1, embedding2].map((vec) =>
      Math.sqrt(vec.reduce((sum, val) => sum + val * val, 0)),
    );

    return magnitudes.some((m) => m === 0)
      ? 0
      : Math.max(0, dotProduct / (magnitudes[0] * magnitudes[1]));
  }

  private generateDefaultEmbedding(): number[] {
    return Array.from({ length: 1536 }, () => (Math.random() - 0.5) * 2);
  }
}
