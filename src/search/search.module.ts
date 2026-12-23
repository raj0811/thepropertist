import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';

@Module({
    imports: [DatabaseModule],
    providers: [SearchService],
    controllers: [SearchController],
})
export class SearchModule { }
