import { createContext } from "react";
import { getFilterInitialValue } from "./utils";
import { IFilterContext } from "./types";

export const FilterContext = createContext<IFilterContext>({
    value: getFilterInitialValue(),
    setValue: () => {}
});