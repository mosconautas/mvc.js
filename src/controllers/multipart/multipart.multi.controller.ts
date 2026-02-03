import { IController, IRequest, IResponse } from "@mosconautas/router";
import { MultipartBaseController } from "./multipart.base.controller";

export class MultipartMultiController extends MultipartBaseController {
    constructor(
        private readonly _name: string,
        controller: IController,
    ) {
        super(controller);
    }

    public async handle(request: IRequest): Promise<IResponse> {
        return this._handle(request, this._name, true);
    }
}
