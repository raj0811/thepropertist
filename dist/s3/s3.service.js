"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3Service = void 0;
const common_1 = require("@nestjs/common");
const client_s3_1 = require("@aws-sdk/client-s3");
const extensions = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
let S3Service = class S3Service {
    client;
    async uploadImage(fileBuffer, name, contentType) {
        const bucket = process.env.S3_BUCKET_NAME;
        const region = process.env.AWS_REGION;
        if (!bucket || !region) {
            throw new common_1.InternalServerErrorException('S3_BUCKET_NAME and AWS_REGION must be configured');
        }
        this.client ??= new client_s3_1.S3Client({ region });
        const key = `properties/${name}.${extensions[contentType]}`;
        try {
            await this.client.send(new client_s3_1.PutObjectCommand({
                Bucket: bucket,
                Key: key,
                Body: fileBuffer,
                ContentType: contentType,
                CacheControl: 'public, max-age=31536000, immutable',
            }), { abortSignal: AbortSignal.timeout(30_000) });
        }
        catch (error) {
            console.log('S3 upload failed', error);
            throw new common_1.BadGatewayException('Image upload failed');
        }
        const base = process.env.S3_PUBLIC_URL?.replace(/\/+$/, '') || `https://${bucket}.s3.${region}.amazonaws.com`;
        return { id: key, url: `${base}/${key}` };
    }
};
exports.S3Service = S3Service;
exports.S3Service = S3Service = __decorate([
    (0, common_1.Injectable)()
], S3Service);
//# sourceMappingURL=s3.service.js.map