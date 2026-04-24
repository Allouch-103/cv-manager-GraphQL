import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { CvModule } from './cv/cv.module';
import { UserModule } from './user/user.module';
import { SkillModule } from './skill/skill.module';

@Module({
  imports: [
    // Configure GraphQL globally
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,          // Use Apollo as the GraphQL server
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'), // Auto-generate schema file
      sortSchema: true,              // Sort schema alphabetically
      subscriptions: {
        'graphql-ws': true,          // Enable WebSocket subscriptions
      },
    }),
    // Import our feature modules
    CvModule,
    UserModule,
    SkillModule,
  ],
})
export class AppModule {}