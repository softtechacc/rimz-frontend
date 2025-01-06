import { ICarDefault } from "shared/lib/types/car.types";
import { IType } from "shared/lib/types/components";
import { ICustomization } from "shared/lib/types/customization.types";
import { createProvider } from "shared/lib/utils/create-provider";

export const {
    WrapProvider: CustomizeProvider,
    useProvider: useCustomizeState,
    useProviderSetter: useCustomizeActions
} = createProvider<ICustomizeContext>({
    isSelectModal: false,
    car: null,
    selected: null,
    type: null
});

export interface ICustomizeContext {
    isSelectModal: boolean;
    car: ICarDefault | null;
    type: IType | null;
    selected: ICustomization | null;
}