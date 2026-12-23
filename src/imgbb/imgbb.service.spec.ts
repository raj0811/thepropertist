import { ImgbbService } from './imgbb.service';

describe('ImgbbService', () => {
    const service = new ImgbbService();
    const originalKey = process.env.IMGBB_API_KEY;

    beforeEach(() => {
        process.env.IMGBB_API_KEY = 'test-key';
    });

    afterEach(() => {
        process.env.IMGBB_API_KEY = originalKey;
        jest.restoreAllMocks();
    });

    it('returns the hosted url', async () => {
        jest.spyOn(global, 'fetch').mockResolvedValue(
            new Response(JSON.stringify({ data: { id: 'abc', url: 'https://i.ibb.co/abc/a.jpg' } })),
        );

        await expect(service.uploadImage(Buffer.from('x'), 'a')).resolves.toEqual({
            id: 'abc',
            url: 'https://i.ibb.co/abc/a.jpg',
        });
    });

    it('passes on the host error', async () => {
        jest.spyOn(global, 'fetch').mockResolvedValue(
            new Response(JSON.stringify({ error: { message: 'Invalid API key' } }), { status: 400 }),
        );

        await expect(service.uploadImage(Buffer.from('x'), 'a')).rejects.toThrow('Invalid API key');
    });

    it('fails without a key', async () => {
        delete process.env.IMGBB_API_KEY;

        await expect(service.uploadImage(Buffer.from('x'), 'a')).rejects.toThrow('IMGBB_API_KEY');
    });
});
