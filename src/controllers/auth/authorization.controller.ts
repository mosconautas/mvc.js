import { Auth, ITokenVerifier } from "@mosconautas/auth";
import { IController, IRequest, IResponse, unauthorized } from "@mosconautas/router";

export class AuthorizationController implements IController {
    constructor(
        private readonly _controller: IController,
        private readonly _tokenVerifier: ITokenVerifier<Auth | boolean | null>,
    ) {}

    public async handle(request: Partial<IRequest>): Promise<IResponse> {
        if (!request.headers?.has("authorization")) {
            return unauthorized("No authorization header provided");
        }

        const auth = await this._tokenVerifier.verify(request.headers.get("authorization")!.substring(7));
        if (!auth) {
            return unauthorized(
                "You aren’t authenticated, either not authenticated at all or authenticated incorrectly, but please reauthenticate and try again.",
            );
        }

        if (typeof auth === "boolean") {
            return this._controller.handle(request);
        }

        return this._controller.handle(Object.assign(request, { auth: auth }));
    }
}
