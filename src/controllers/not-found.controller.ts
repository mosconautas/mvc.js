import { IController, IResponse, notFound } from "@mosconautas/router";

export class NotFoundController implements IController {
    public async handle(): Promise<IResponse> {
        return notFound();
    }
}
