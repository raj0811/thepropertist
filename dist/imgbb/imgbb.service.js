"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImgbbService = void 0;
const common_1 = require("@nestjs/common");
let ImgbbService = class ImgbbService {
    async uploadImage(fileBuffer, name) {
        const apiKey = process.env.IMGBB_API_KEY;
        if (!apiKey) {
            throw new common_1.InternalServerErrorException('IMGBB_API_KEY is not configured');
        }
        let response;
        let result;
        try {
            response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
                method: 'POST',
                body: new URLSearchParams({ image: fileBuffer.toString('base64'), name }),
                signal: AbortSignal.timeout(30_000),
            });
            result = await response.json();
        }
        catch {
            throw new common_1.BadGatewayException('Could not reach the image host');
        }
        if (!response.ok || !result?.data?.url) {
            throw new common_1.BadGatewayException(result?.error?.message ?? 'Image upload failed');
        }
        return { id: result.data.id, url: result.data.url };
    }
};
exports.ImgbbService = ImgbbService;
exports.ImgbbService = ImgbbService = __decorate([
    (0, common_1.Injectable)()
], ImgbbService);
//# sourceMappingURL=imgbb.service.js.map