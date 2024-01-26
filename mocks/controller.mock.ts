import { JestMock } from "@mosconautas/test";
import type { IController } from "../src";

export class ControllerMock extends JestMock implements IController {
    public get handle(): jest.Mock {
        return this.that;
    }
}
