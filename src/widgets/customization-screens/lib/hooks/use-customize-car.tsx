import { useQuery } from "@tanstack/react-query";
import { ApiEnum } from "shared/lib/enums/api.enum";
import { ICarDefault } from "shared/lib/types/car.types";

export function useCustomizeCar() {
    const { data } = useQuery<ICarDefault>({ queryKey: [ApiEnum.CAR_DEFAULT] })
    return data;
}