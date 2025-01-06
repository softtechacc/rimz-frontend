import { useQuery } from "@tanstack/react-query"
import { ApiEnum } from "shared/lib/enums/api.enum"
import { ICase } from "shared/lib/types"

export const useCase = () => {
    const { data } = useQuery<ICase>({ queryKey: [ApiEnum.CASE_ITEM] });
    return data!;
}