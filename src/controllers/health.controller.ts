import { IController, IResponse, ok } from "@mosconautas/router";

export class HealthController implements IController {
    constructor() {}

    public async handle(): Promise<IResponse> {
        return ok({
            uptime: process.uptime(),
            status: "UP",
            message: "Service is running",
            timestamp: Date.now(),
        });
    }
}
