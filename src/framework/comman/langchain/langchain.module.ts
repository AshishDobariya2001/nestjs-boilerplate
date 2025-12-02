import { Module } from '@nestjs/common';
import { LangchainService } from './langchain.service';
import { EmbeddingService } from './services/embedding.service';

@Module({
  imports: [],
  providers: [LangchainService, EmbeddingService],
  exports: [LangchainService],
})
export class LangchainModule {}
