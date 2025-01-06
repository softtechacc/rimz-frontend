import { IFilter } from "./types";

export const getFilterInitialValue = (): IFilter => ({
    color: null,
    diameter: null,
    services: [],
    mark: null,
    model: null,
    modification: null,
    type: null,
    year_of_issue: null,
    count_wheels: 1,
    page: 1,
    sort: { 
        views: "DESC", 
        model: "ASC" 
    },

    counterUpdate: 0,

    errors: {},

    rimCap: null
});