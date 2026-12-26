export declare class S3Service {
    private client?;
    uploadImage(fileBuffer: Buffer, name: string, contentType: string): Promise<{
        id: string;
        url: string;
    }>;
}
