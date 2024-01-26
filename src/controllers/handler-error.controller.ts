import { DomainException } from "@mosconautas/error";
import type { ILoggerError } from "@mosconautas/logger";
import { IController, IRequest, IResponse, badRequest, serverError } from "@mosconautas/router";

export class HandlerErrorController implements IController {
    constructor(private readonly _controller: IController, private readonly _loggerError: ILoggerError) {}

    public async handle(request: IRequest): Promise<IResponse> {
        try {
            const httpResponse = await this._controller.handle(request);

            if (httpResponse.statusCode === 500) {
                await this._loggerError.error(httpResponse.body.stack);
            }

            return httpResponse;
        } catch (error: any) {
            if (error instanceof DomainException) {
                return badRequest(error);
            }

            await this._loggerError.error(error.stack);

            return serverError(error);
        }
    }
}
