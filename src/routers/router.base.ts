import { HttpMethod } from "@mosconautas/http";
import type { IRouter } from "../router";
import { ControllerFactory, Middleware } from "./facade";

export abstract class RouterBase<Server> implements IRouter<Server> {
    public get native(): Server {
        return this._router;
    }

    constructor(protected readonly _router: Server, protected readonly _middlewares?: Middleware) {}

    public async request(path: string, method: HttpMethod, controller: ControllerFactory): Promise<void> {
        switch (method) {
            case HttpMethod.Get:
                await this.get(path, controller);
                break;
            case HttpMethod.Post:
                await this.post(path, controller);
                break;
            case HttpMethod.Put:
                await this.put(path, controller);
                break;
            case HttpMethod.Delete:
                await this.delete(path, controller);
                break;
            case HttpMethod.Patch:
                await this.patch(path, controller);
                break;
            case HttpMethod.Head:
                await this.head(path, controller);
                break;
            case HttpMethod.Options:
                await this.options(path, controller);
                break;
        }
    }

    public abstract get(path: string, controller: ControllerFactory): Promise<void>;
    public abstract post(path: string, controller: ControllerFactory): Promise<void>;
    public abstract put(path: string, controller: ControllerFactory): Promise<void>;
    public abstract delete(path: string, controller: ControllerFactory): Promise<void>;
    public abstract patch(path: string, controller: ControllerFactory): Promise<void>;
    public abstract head(path: string, controller: ControllerFactory): Promise<void>;
    public abstract options(path: string, controller: ControllerFactory): Promise<void>;
    public abstract adapt(controller: ControllerFactory): any;

    public static adapt(controller: ControllerFactory, middlewares?: Middleware): any {
        if (middlewares) {
            return () => middlewares(controller);
        }

        return controller;
    }
}
