import { Module } from '@nestjs/common';
import { HttpClientService } from './services/http-client.service';
import { CloudinaryService } from '@/framework/comman/shared/services/cloudinary.service';

@Module({
  imports: [],
  providers: [HttpClientService, CloudinaryService],
  exports: [HttpClientService, CloudinaryService],
})
export class SharedModule {}
