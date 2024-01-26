import type { IController, IResponse } from "../controller";
import { ok } from "../facade";

export class PingController implements IController {
	public async handle(): Promise<IResponse> {
		return ok("pong");
	}
}
