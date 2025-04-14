import { IController, IRequest, IResponse } from "@mosconautas/router";
import { RequestHandler } from "express";
import { File } from "node:buffer";

export abstract class MulterBaseController implements IController {
    constructor(private readonly _controller: IController) {}

    public abstract handle(request: IRequest): Promise<IResponse>;

    protected async _handle(handler: RequestHandler, request: IRequest): Promise<IResponse> {
        return new Promise(async (resolve, reject) => {
            handler(request.root, request.root.res, async (error) => {
                if (error) {
                    return reject(error);
                }

                if (request.root.files) {
                    const files: Express.Multer.File[] = Array.isArray(request.root.files)
                        ? request.root.files
                        : Object.values(request.root.files).flat();

                    Object.assign(request, {
                        files: files.map((file) => this._adaptFile(file)),
                    });
                }

                resolve(
                    await this._controller.handle({
                        ...request,
                        file: request.root.file ? this._adaptFile(request.root.file) : undefined,
                    })
                );
            });
        });
    }

    protected _adaptFile(file: Express.Multer.File): File {
        return new File([file.buffer], file.originalname, {
            type: file.mimetype,
        });
    }
}
