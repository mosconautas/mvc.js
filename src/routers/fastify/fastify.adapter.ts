import type { HttpMethod } from "@mosconautas/http";
import type { FastifyReply, FastifyRequest } from "fastify";
import { ControllerFactory } from "../facade";

export function adaptFastify(controller: ControllerFactory) {
    return async (req: FastifyRequest, res: FastifyReply) => {
        const response = await controller().handle({
            body: req.body,
            url: req.url,
            origin: req.hostname,
            method: req.method.toUpperCase() as HttpMethod,
            params: req.params as Record<string, string>,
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

        if (!response.body) {
            return res.code(response.statusCode).send();
        }

        if ("toJSON" in response.body) {
            return res.code(response.statusCode).send(response.body.toJSON());
        }

        return res.code(response.statusCode).send(response.body);
    };
}
