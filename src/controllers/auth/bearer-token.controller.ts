import type { IBearerTokenVerifier } from "@mosconautas/auth";
import { IController, IRequest, IResponse, unauthorized } from "@mosconautas/router";

export class BearerTokenController implements IController {
    constructor(
        private readonly _controller: IController,
        private readonly _bearerToken: IBearerTokenVerifier<boolean | object>
    ) {}

    public async handle(request: Partial<IRequest<any, any, any>>): Promise<IResponse> {
        if (!request.headers?.has("authorization")) {
            return unauthorized("No authorization header provided");
        }

        const auth = await this._bearerToken.verify(request.headers.get("authorization")!);
        if (!auth) {
            return unauthorized(
                "You aren’t authenticated, either not authenticated at all or authenticated incorrectly, but please reauthenticate and try again."
            );
        }

        if (typeof auth === "boolean") {
            return this._controller.handle(request);
        }

        return this._controller.handle(Object.assign(request, { auth: auth }));
    }
}
