import { HttpMethod } from "@mosconautas/http";
import type { IRoute, IRouter } from "../router";
import { ControllerFactory } from "./facade";

export class Route<T = any> implements IRoute<IRoute<T>> {
    constructor(
        public readonly path: string,
        public readonly method: HttpMethod,
        public readonly controller: ControllerFactory
    ) {}

    public async use(router: IRouter): Promise<void> {
        await router.request(this.path, this.method, this.controller);
    }

    public static get(path: string, controller: ControllerFactory): Route {
        return new Route(path, HttpMethod.Get, controller);
    }

    public static post(path: string, controller: ControllerFactory): Route {
        return new Route(path, HttpMethod.Post, controller);
    }

    public static put(path: string, controller: ControllerFactory): Route {
        return new Route(path, HttpMethod.Put, controller);
    }

    public static delete(path: string, controller: ControllerFactory): Route {
        return new Route(path, HttpMethod.Delete, controller);
    }

    public static patch(path: string, controller: ControllerFactory): Route {
        return new Route(path, HttpMethod.Patch, controller);
    }

    public static head(path: string, controller: ControllerFactory): Route {
        return new Route(path, HttpMethod.Head, controller);
    }

    public static options(path: string, controller: ControllerFactory): Route {
        return new Route(path, HttpMethod.Options, controller);
    }
}
