import type { HttpMethod } from "@mosconautas/http";
import type { Request, Response } from "express";
import { ControllerFactory } from "../facade";

export function adaptExpress(controller: ControllerFactory): any {
    return async (req: Request, res: Response) => {
        const response = await controller().handle({
            url: req.url,
            method: req.method.toUpperCase() as HttpMethod,
            body: req.body,
            params: req.params,
            origin: req.hostname,
            query: req.query as Record<string, string>,
            headers: new Headers(req.headers as Record<string, string>),
        });

        if (response.headers) {
            for (const [key, value] of response.headers) {
                res.header(key, value);
            }
        }

        if (response.redirectUrl) {
            return res.redirect(response.redirectUrl.toString());
        }

        if (response.body === null || response.body === undefined) {
            return res.status(response.statusCode).end();
        }

        return res.status(response.statusCode).json(response.body).end();
    };
}
