import { Router, type Handler } from "express";
import type { IRouter } from "../../router";
import { ControllerFactory, Middleware } from "../facade";
import { RouterBase } from "../router.base";
import { adaptExpress } from "./express.adapter";

export class ExpressRouter extends RouterBase<Router> implements IRouter<Router> {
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

    public adapt(controller: ControllerFactory): Handler {
        return ExpressRouter.adapt(controller, this._middlewares);
    }

    public static adapt(controller: ControllerFactory, middlewares?: Middleware): Handler {
        return adaptExpress(RouterBase.adapt(controller, middlewares));
    }
}
