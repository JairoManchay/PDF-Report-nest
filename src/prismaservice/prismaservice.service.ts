import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { Pool } from 'pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {

    constructor() {
        super({
        adapter: new PrismaPg(
            new Pool({
            connectionString: process.env.DATABASE_URL,
            })
        ),
        });
    }
            
    async onModuleInit() {
        console.log('PrismaService has been initialized.');
        await this.$connect();
    }

    async onModuleDestroy() {
        await this.$disconnect();
    }
}
