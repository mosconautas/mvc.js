import type { IRequest } from "@mosconautas/router";

export class Cors {
    constructor(private readonly _settings?: Cors.Settings) {}

    public handle(request: IRequest): Headers {
        const headers = new Headers();

        this.configOrigin(headers);
        this.configCredentials(headers);
        this.configMethods(headers);
        this.configAllowedHeaders(headers, request);
        this.configMaxAge(headers);
        this.configExposedHeaders(headers);

        return headers;
    }

    public configExposedHeaders(headers: Headers) {
        const exposed = this._settings?.exposeHeaders;

        if (exposed) {
            headers.set("Access-Control-Expose-Headers", Array.isArray(exposed) ? exposed.join(",") : exposed);
        }
    }

    public configMaxAge(headers: Headers) {
        if (this._settings?.maxAge) {
            headers.set("Access-Control-Max-Age", this._settings.maxAge.toString());
        }
    }

    public configAllowedHeaders(headers: Headers, request: IRequest) {
        const allowed = this._settings?.headers;

        if (allowed) {
            headers.set("Access-Control-Allow-Headers", Array.isArray(allowed) ? allowed.join(",") : allowed);
        } else {
            if (request.headers.has("Access-Control-Request-Headers")) {
                headers.set("Access-Control-Allow-Headers", request.headers.get("Access-Control-Request-Headers")!);
            }

            headers.append("Vary", "Access-Control-Request-Headers");
        }
    }

    public configMethods(headers: Headers) {
        const methods = this._settings?.methods;

        if (methods) {
            headers.set("Access-Control-Allow-Methods", Array.isArray(methods) ? methods.join(",") : methods);
        }
    }

    public configCredentials(headers: Headers) {
        if (this._settings?.credentials) {
            headers.set("Access-Control-Allow-Credentials", "true");
        }
    }

    public configOrigin(headers: Headers) {
        const origin = this._settings?.origin;

        if (origin === "*") {
            headers.set("Access-Control-Allow-Origin", "*");
            return;
        }

        if (typeof origin === "string") {
            headers.set("Access-Control-Allow-Origin", origin);
        } else if (this.isAllowedOrigin(headers.get("Origin"))) {
            headers.set("Access-Control-Allow-Origin", headers.get("Origin")!);
        }

        headers.append("Vary", "Origin");
    }

    public isAllowedOrigin(origin: string | null): boolean {
        if (origin === null) {
            return false;
        }

        const allowed = this._settings?.origin;

        if (allowed === "*") {
            return true;
        }

        if (typeof allowed === "string") {
            return origin === allowed;
        }

        if (allowed instanceof RegExp) {
            return allowed.test(origin);
        }

        if (Array.isArray(allowed)) {
            return allowed.some((o) => this.isAllowedOrigin(o));
        }

        return false;
    }
}

export namespace Cors {
    export interface Settings {
        origin?: string | RegExp | string[];
        methods?: string | string[];
        headers?: string | string[];
        exposeHeaders?: string | string[];
        credentials?: boolean;
        maxAge?: number;
    }
}
