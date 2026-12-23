import { SearchService } from './search.service';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    ask(body: {
        query?: string;
    }): Promise<{
        wanted: {
            bhk: number[];
            location: string;
            listingType: string;
            maxPrice: number;
            wants: string[];
        };
        outsideArea: boolean;
        summary: any;
        results: {
            property: any;
            has: string[];
            lacks: string[];
            unknown: string[];
        }[];
    }>;
}
