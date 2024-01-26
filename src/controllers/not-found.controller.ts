import type { IController, IResponse } from "../controller";
import { notFound } from "../facade";

export class NotFoundController implements IController {
	public async handle(): Promise<IResponse> {
		return notFound();
	}
}
