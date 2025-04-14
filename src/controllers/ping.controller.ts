import { IController, IResponse, ok } from "@mosconautas/router";

export class PingController implements IController {
    constructor() {}

    public async handle(): Promise<IResponse> {
        return ok("pong");
    }
}
