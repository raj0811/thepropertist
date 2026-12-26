import { Module } from '@nestjs/common';
import { PropertiesController } from './properties.controller';
import { AgentAuthGuard } from 'src/AuthGuard/agent.AuthGuard';
import { PropertiesService } from './properties.service';
import { DatabaseModule } from 'src/database/database.module';
import { AgentModule } from 'src/agent/agent.module';
import { S3Module } from 'src/s3/s3.module';

@Module({
  imports: [DatabaseModule, AgentModule, S3Module],
  providers: [AgentAuthGuard, PropertiesService],
  controllers: [PropertiesController]
})
export class PropertiesModule { }
