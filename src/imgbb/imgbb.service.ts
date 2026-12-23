import { BadGatewayException, Injectable, InternalServerErrorException } from '@nestjs/common';

@Injectable()
export class ImgbbService {
    async uploadImage(fileBuffer: Buffer, name: string): Promise<{ id: string; url: string }> {
        const apiKey = process.env.IMGBB_API_KEY;

        if (!apiKey) {
            throw new InternalServerErrorException('IMGBB_API_KEY is not configured');
        }

        let response: Response;
        let result: any;

        try {
            response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
                method: 'POST',
                body: new URLSearchParams({ image: fileBuffer.toString('base64'), name }),
                signal: AbortSignal.timeout(30_000),
            });
            result = await response.json();
        } catch {
            throw new BadGatewayException('Could not reach the image host');
        }

        if (!response.ok || !result?.data?.url) {
            throw new BadGatewayException(result?.error?.message ?? 'Image upload failed');
        }

        return { id: result.data.id, url: result.data.url };
    }
}
