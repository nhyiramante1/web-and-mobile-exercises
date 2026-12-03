import { DataService } from "./dataService";
import type { Location, PersonName, RandomUser } from "./types";

// Fetches a new batch of people and appends one table row per person, in the order received.
export async function addDataRows(): Promise<void> {
  // The provided index.html always contains <tbody id="rows">, so it can't be null here.
  const tableBody = document.querySelector<HTMLTableSectionElement>("#rows")!;

  const service = new DataService();
  await service.fetchData();

  for (const person of service.getData()) {
    createRow(tableBody, person);
  }
}

export function createRow(parentElem: HTMLTableSectionElement, rowData: RandomUser): void {
  const { name, gender, location, dob, phone, picture } = rowData;
  const row = parentElem.insertRow();

  // textContent (not innerHTML) so remote data is always shown as text, never parsed as HTML.
  row.insertCell().textContent = formatName(name);
  row.insertCell().textContent = capitalize(gender);
  row.insertCell().textContent = formatAddress(location);
  row.insertCell().textContent = String(dob.age);
  row.insertCell().textContent = phone;

  const photo = document.createElement("img");
  photo.src = picture.thumbnail;
  photo.alt = `Photo of ${name.first} ${name.last}`;
  photo.width = 48;
  photo.height = 48;
  row.insertCell().appendChild(photo);
}

const formatName = ({ title, first, last }: PersonName): string => `${title} ${first} ${last}`;

const capitalize = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1);

const formatAddress = ({ street, city, state, postcode, country }: Location): string =>
  `${street.number} ${street.name}, ${city}, ${state} ${postcode}, ${country}`;
