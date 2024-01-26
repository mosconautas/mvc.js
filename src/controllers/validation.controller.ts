import { ArgumentParamException } from "@mosconautas/error";
import type { IValidation } from "@mosconautas/validation";
import type { IController, IRequest, IResponse } from "../controller";
import { badRequest } from "../facade";

/**
 * @description A controller that validates the request before calling the controller.
 * @description Supports only `body`, `query`, `params` and `headers` validation.
 */
export class ValidationController implements IController {
    constructor(private readonly _controller: IController, private readonly _validation: IValidation) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const values = {
            headers: Object.fromEntries(request.headers),
            params: request.params,
            query: request.query,
            body: request.body,
        };

        const invalid = await this._validation.validate(values);
        if (invalid) {
            return badRequest(new ArgumentParamException(values, invalid));
        }

        return await this._controller.handle(request);
    }
}
