import {rules, createComparison} from "../lib/compare.js";


export function initSearching(searchField) {
    // @todo: #5.1 — настроить компаратор
        const compare = createComparison(['skipEmptyTargetValues'], [rules.searchMultipleFields(['date', 'customer', 'seller'],searchField, false)]);
    return (data, state, action) => {
        // @todo: #5.2 — применить компаратор
        return data.filter(item => compare(state, item));
    }
}