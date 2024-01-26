import type { FastifyInstance } from "fastify";
import type { IRouter } from "../../router";
import { ControllerFactory, Middleware } from "../facade";
import { RouterBase } from "../router.base";
import { adaptFastify } from "./fastify.adapter";

export class FastifyRouter extends RouterBase<FastifyInstance> implements IRouter<FastifyInstance> {
    public async get(path: string, controller: ControllerFactory): Promise<void> {
        this._router.get(path, this.adapt(controller));
    }

    public async post(path: string, controller: ControllerFactory): Promise<void> {
        this._router.post(path, this.adapt(controller));
    }

    public async put(path: string, controller: ControllerFactory): Promise<void> {
        this._router.put(path, this.adapt(controller));
    }

    public async delete(path: string, controller: ControllerFactory): Promise<void> {
        this._router.delete(path, this.adapt(controller));
    }

    public async patch(path: string, controller: ControllerFactory): Promise<void> {
        this._router.patch(path, this.adapt(controller));
    }

    public async head(path: string, controller: ControllerFactory): Promise<void> {
        this._router.head(path, this.adapt(controller));
    }

    public async options(path: string, controller: ControllerFactory): Promise<void> {
        this._router.options(path, this.adapt(controller));
    }

    public adapt(controller: ControllerFactory): any {
        return FastifyRouter.adapt(controller, this._middlewares);
    }

    public static adapt(controller: ControllerFactory, middlewares?: Middleware): any {
        return adaptFastify(RouterBase.adapt(controller, middlewares));
    }
}
