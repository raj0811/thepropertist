import { DatabaseService } from "../database/database.service";
type Wanted = {
    bhk: number[];
    location: string;
    listingType: string;
    maxPrice: number;
    wants: string[];
};
export declare class SearchService {
    private readonly databaseService;
    constructor(databaseService: DatabaseService);
    private openai;
    private json;
    private understand;
    private describe;
    private rank;
    ask(query: unknown): Promise<{
        wanted: Wanted;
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
export {};
