import { Module } from '@nestjs/common';
import { CvService } from './cv.service';
import { CvResolver } from './cv.resolver';
import { UserModule } from '../user/user.module';
import { SkillModule } from '../skill/skill.module';
import { pubSubProvider } from './pubsub.provider';

@Module({
  imports: [
    UserModule,  // We need UserService from UserModule
    SkillModule, // We need SkillService from SkillModule
  ],
  providers: [
    CvResolver,
    CvService,
    pubSubProvider, // Provide the PubSub instance
  ],
})
export class CvModule {}