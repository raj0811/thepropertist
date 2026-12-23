import { Module } from '@nestjs/common';
import { PropertiesController } from './properties.controller';
import { AgentAuthGuard } from 'src/AuthGuard/agent.AuthGuard';
import { PropertiesService } from './properties.service';
import { DatabaseModule } from 'src/database/database.module';
import { AgentModule } from 'src/agent/agent.module';
import { ImgbbModule } from 'src/imgbb/imgbb.module';

@Module({
  imports: [DatabaseModule, AgentModule, ImgbbModule],
  providers: [AgentAuthGuard, PropertiesService],
  controllers: [PropertiesController]
})
export class PropertiesModule { }
