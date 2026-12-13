import { uiTexts } from "../../data/uiTexts";
import { buildThought } from "./buildThought";
import { saveNewThought } from "../../storage/saveNewThought";
import { displayError } from "../../lib/displayError";
import { displayToast } from "../../lib/displayToast";

export function handleSubmit(event: SubmitEvent) {
    if (event.currentTarget instanceof HTMLFormElement) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);

        try {
            const thought = buildThought(data);
            saveNewThought(thought);
            displayToast(uiTexts.capture.saved, false);
            event.currentTarget.reset();
        } catch (err) {
            displayError(err);
        }
    }
}
