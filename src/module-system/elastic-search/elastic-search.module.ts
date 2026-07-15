import { Module, Global } from '@nestjs/common';
import { ElasticsearchModule } from '@nestjs/elasticsearch';
import { ELASTIC_NODE, ELASTIC_USERNAME, ELASTIC_PASSWORD } from '../../common/constants/app.constant.js';

@Global()
    @Module({
        imports: [ElasticsearchModule.register({
            node: ELASTIC_NODE,
            auth: {
                username: ELASTIC_USERNAME as string,
                password: ELASTIC_PASSWORD as string
            },
            tls: {
                // bỏ qua SSL
                rejectUnauthorized: false
            }
        })],
        exports: [ElasticsearchModule],
})
export class ElasticSearchModule {}
