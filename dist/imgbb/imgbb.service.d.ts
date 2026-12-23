export declare class ImgbbService {
    uploadImage(fileBuffer: Buffer, name: string): Promise<{
        id: string;
        url: string;
    }>;
}
