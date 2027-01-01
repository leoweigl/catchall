import { removeThoughts } from "../thoughts/removeThoughts";
import { loadThoughts } from "./loadThoughts";
import { saveThoughtList } from "./saveThoughtList";

export function deleteThoughts(ids: string[]) {
    saveThoughtList(removeThoughts(loadThoughts(), ids));
}
