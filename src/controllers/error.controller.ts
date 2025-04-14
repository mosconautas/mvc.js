import { DomainException } from "@mosconautas/error";
import type { ILogger } from "@mosconautas/logger";
import { IController, IRequest, IResponse, badRequest, serverError } from "@mosconautas/router";

export class ErrorController implements IController {
    constructor(private readonly _controller: IController, private readonly _logger: ILogger) {}

    public async handle(request: IRequest): Promise<IResponse> {
        try {
            const httpResponse = await this._controller.handle(request);

            switch (true) {
                case httpResponse.statusCode >= 400 && httpResponse.statusCode < 500:
                    await this._logger.warn(httpResponse.body);
                    break;
                case httpResponse.statusCode >= 500:
                    await this._logger.error(httpResponse.body);
                    break;
            }

            return httpResponse;
        } catch (error: any) {
            if (error instanceof DomainException) {
                await this._logger.warn(error.stack);

                return badRequest(error);
            }

            await this._logger.error(error.stack);

            return serverError(error);
        }
    }
}
