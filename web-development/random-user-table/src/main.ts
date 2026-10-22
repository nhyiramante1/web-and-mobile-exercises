import { addDataRows } from "./populateTable";

// The button is part of the provided index.html, so it can't be null here.
const fetchButton = document.querySelector<HTMLButtonElement>("#fetch-data")!;

fetchButton.addEventListener("click", addDataRows);
