import { IController, IRequest, IResponse } from "@mosconautas/router";
import multer from "multer";
import { MulterBaseController } from "./multer.base.controller";

export class MulterSingleController extends MulterBaseController {
    constructor(private readonly _name: string, controller: IController) {
        super(controller);
    }

    public async handle(request: IRequest): Promise<IResponse> {
        return await this._handle(multer().single(this._name), request);
    }
}
