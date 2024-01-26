import { IController, IResponse, ok } from "@mosconautas/router";

export class PingController implements IController {
    public async handle(): Promise<IResponse> {
        return ok("pong");
    }
}
