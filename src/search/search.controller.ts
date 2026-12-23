import { Body, Controller, Post } from '@nestjs/common';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
    constructor(private readonly searchService: SearchService) { }

    @Post('ask')
    ask(@Body() body: { query?: string }) {
        return this.searchService.ask(body?.query);
    }
}
