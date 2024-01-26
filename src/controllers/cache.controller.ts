import type { ICaching } from "@mosconautas/caching";
import { HttpMethod } from "@mosconautas/http";
import type { ILoggerDebug } from "@mosconautas/logger";
import type { IController, IRequest, IResponse } from "@mosconautas/router";

export class CacheController implements IController {
    constructor(
        private readonly _cache: ICaching,
        private readonly _controller: IController,
        private readonly _loggerDebug?: ILoggerDebug
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const key = this._getCacheKey(request);
        const cache = await this._cache.get(key, { parse: JSON.parse });
        if (cache) {
            return cache;
        }

        const httpResponse = await this._controller.handle(request);

        if (httpResponse.statusCode >= 200 && httpResponse.statusCode <= 299) {
            this._cache
                .set(key, httpResponse)
                .then(() => {
                    this._loggerDebug?.debug(`Saved cache for key: ${key}`);
                })
                .catch((error) => {
                    this._loggerDebug?.debug(`Unable to save cache for key: ${key}`, error);
                });
        }

        return httpResponse;
    }

    private _getCacheKey(request: IRequest): string {
        if (request.body && request.method !== HttpMethod.Get) {
            return `${request.method}:${request.url}:${JSON.stringify(request.body)}`;
        }

        return `${request.method}:${request.url}`;
    }
}
