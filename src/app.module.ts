import { Module,Inject } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './module-api/auth/auth.module.js';
import { PrismaModule } from './module-system/prisma/generated/prisma.module.js';
import { TokenModule } from './module-system/token/token.module.js';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { AuthGuard } from './common/guard/auth.guard';
import { RoleGuard } from './common/guard/role.guard.js';
import { ArticleModule } from './module-api/article/article.module';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor.js';
import { ResponseSuccessInterceptor } from './common/interceptors/response-success.interceptor.js';
import { CacheModule } from '@nestjs/cache-manager';
import KeyvRedis from '@keyv/redis';
import { REDIS_URL } from "./common/constants/app.constant"
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager'
import { ElasticSearchModule } from './module-system/elastic-search/elastic-search.module';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { SearchAppModule } from './module-api/search-app/search-app.module';
import { TotpModule } from './module-api/totp/totp.module';
import { OrderModule } from './module-api/order/order.module';
import { RabbitMqModule } from './module-system/rabbit-mq/rabbit-mq.module';

@Module({
  imports: [AuthModule, PrismaModule, TokenModule, ArticleModule,
    CacheModule.register({
      isGlobal: true,
      stores: [new KeyvRedis(REDIS_URL)]
     }),
    ElasticSearchModule,
    SearchAppModule,
    TotpModule,
    OrderModule,
    RabbitMqModule],
  controllers: [AppController],
  providers: [AppService, {
      provide: APP_GUARD,
      useClass: AuthGuard,
  },
  {
      provide: APP_GUARD,
      useClass: RoleGuard,
    },
    //provide: mang key để nestjs biết cái công việc cần phải xử lý
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    }, {
      provide: APP_INTERCEPTOR,
      useClass: ResponseSuccessInterceptor,
    }],
})
export class AppModule {
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache,
    private readonly elasticsearchService: ElasticsearchService) { }

  async onModuleInit() {
    try {
      await this.cacheManager.get('healthcheck');
      console.log("[REDIS] connected successfully");
    } catch (error) {
      console.log({ error });
    }

    try {
      const res = await this.elasticsearchService.ping();
      console.log("[ELASTICSEARCH] connected successfully: ", res);
    } catch (error) {
      console.log({ error });
    }
   }
    

}
