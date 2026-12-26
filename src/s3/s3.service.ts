import { BadGatewayException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

const extensions: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

@Injectable()
export class S3Service {
    private client?: S3Client;

    async uploadImage(fileBuffer: Buffer, name: string, contentType: string): Promise<{ id: string; url: string }> {
        const bucket = process.env.S3_BUCKET_NAME;
        const region = process.env.AWS_REGION;

        if (!bucket || !region) {
            throw new InternalServerErrorException('S3_BUCKET_NAME and AWS_REGION must be configured');
        }

        // Credentials come from the AWS SDK: the access key variables locally, the instance role on AWS.
        this.client ??= new S3Client({ region });
        const key = `properties/${name}.${extensions[contentType]}`;

        try {
            await this.client.send(
                new PutObjectCommand({
                    Bucket: bucket,
                    Key: key,
                    Body: fileBuffer,
                    ContentType: contentType,
                    // Every upload gets a new name, so browsers may keep it.
                    CacheControl: 'public, max-age=31536000, immutable',
                }),
                { abortSignal: AbortSignal.timeout(30_000) },
            );
        } catch (error) {
            // The details name the account and bucket, so they stay in the server log.
            console.log('S3 upload failed', error);
            throw new BadGatewayException('Image upload failed');
        }

        // S3_PUBLIC_URL is the CloudFront (or other) address in front of the bucket, if there is one.
        const base = process.env.S3_PUBLIC_URL?.replace(/\/+$/, '') || `https://${bucket}.s3.${region}.amazonaws.com`;
        return { id: key, url: `${base}/${key}` };
    }
}
