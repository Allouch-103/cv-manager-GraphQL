import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// @Global() means this module is available everywhere
// without needing to import it in every module
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],  // Share PrismaService with all modules
})
export class PrismaModule {}