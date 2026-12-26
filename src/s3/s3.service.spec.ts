import { S3Client } from '@aws-sdk/client-s3';
import { S3Service } from './s3.service';

describe('S3Service', () => {
    const saved = { ...process.env };

    beforeEach(() => {
        process.env.S3_BUCKET_NAME = 'photos';
        process.env.AWS_REGION = 'ap-south-1';
        delete process.env.S3_PUBLIC_URL;
    });

    afterEach(() => {
        process.env = { ...saved };
        jest.restoreAllMocks();
    });

    const upload = () => new S3Service().uploadImage(Buffer.from('x'), 'a', 'image/jpeg');

    it('returns the bucket address', async () => {
        jest.spyOn(S3Client.prototype, 'send').mockResolvedValue({} as never);

        await expect(upload()).resolves.toEqual({
            id: 'properties/a.jpg',
            url: 'https://photos.s3.ap-south-1.amazonaws.com/properties/a.jpg',
        });
    });

    it('uses the public address when there is one', async () => {
        process.env.S3_PUBLIC_URL = 'https://cdn.example.com/';
        jest.spyOn(S3Client.prototype, 'send').mockResolvedValue({} as never);

        await expect(upload()).resolves.toHaveProperty('url', 'https://cdn.example.com/properties/a.jpg');
    });

    it('reports a failed upload', async () => {
        jest.spyOn(console, 'log').mockImplementation(() => { });
        jest.spyOn(S3Client.prototype, 'send').mockRejectedValue(new Error('AccessDenied') as never);

        await expect(upload()).rejects.toThrow('Image upload failed');
    });

    it('fails without a bucket', async () => {
        delete process.env.S3_BUCKET_NAME;

        await expect(upload()).rejects.toThrow('S3_BUCKET_NAME');
    });
});
