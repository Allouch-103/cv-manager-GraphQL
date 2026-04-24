import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? 'file:./dev.db',
});

// We extend PrismaClient to add NestJS lifecycle hooks
@Injectable()
export class PrismaService extends PrismaClient 
  implements OnModuleInit, OnModuleDestroy {

  constructor() {
    super({ adapter });
  }
  
  // Connect to database when the app starts
  async onModuleInit() {
    await this.$connect();
    console.log('✅ Database connected');
  }

  // Disconnect when the app stops (clean up)
  async onModuleDestroy() {
    await this.$disconnect();
    console.log('❌ Database disconnected');
  }
}