import { ITextLocale } from "./components";
import { IFileObject } from "./file";
import { IResponse } from "./global";

export interface IRimService {
    id: number;
    name: ITextLocale;
    text: ITextLocale;
    price: number;
    preview?: IFileObject;
}

export type IRimServiceResult = IResponse<IRimService>;