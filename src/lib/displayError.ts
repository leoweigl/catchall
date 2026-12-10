import { displayToast } from "./displayToast";
import { toErrorMessage } from "./toErrorMessage";

export function displayError(err: unknown) {
    displayToast(toErrorMessage(err), true);
}
