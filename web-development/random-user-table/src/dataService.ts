import type { RandomUser, RandomUserResponse } from "./types";

const API_URL = "https://randomuser.me/api/?results=10";
const TIMEOUT_MS = 8000;

export class DataService {
  private people: RandomUser[] = [];

  // url and timeoutMs are optional so tests can point the service at failing endpoints.
  async fetchData(url: string = API_URL, timeoutMs: number = TIMEOUT_MS): Promise<void> {
    try {
      // fetch() has no timeout of its own; the signal aborts the request if it runs too long.
      const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });

      if (!response.ok) {
        console.log(`DataService: server responded with ${response.status} ${response.statusText}`);
        return;
      }

      const data = (await response.json()) as RandomUserResponse;
      if(
        typeof data !== "object" ||
        data == null ||
        !Array.isArray(data.results)
      )
      {
        console.log("DataService: response did not contain a valid results array", data);
        return;
      }

      this.people.push(...data.results);
    } catch (error) {
      if (error instanceof DOMException && error.name === "TimeoutError") {
        console.log(`DataService: request timed out after ${timeoutMs} ms`);
      } else if (error instanceof SyntaxError) {
        console.log("DataService: response was not valid JSON", error);
      } else {
        console.log("DataService: request failed (network down or service unreachable)", error);
      }
    }
  }

  getData(): RandomUser[] {
    return this.people;
  }
}

// ---------------------------------------------------------------------------
// Manual test. Run with `node src/dataService.ts`, inspect the output, then
// comment this block out so it doesn't run in the browser.
// ---------------------------------------------------------------------------

// console.log("--- Happy path ---");
// const service = new DataService();
// await service.fetchData();
// const people = service.getData();
// console.log(`Fetched ${people.length} people:`);
// for (const person of people) {
//   const { name, gender, dob, phone, location, picture } = person;
//   console.log(
//     `${name.first} ${name.last} | ${gender} | age ${dob.age} | ${phone} | ` +
//       `${location.city}, ${location.country} | ${picture.thumbnail}`,
//   );
// }

// console.log("\n--- Second fetch on the same instance appends ---");
// await service.fetchData();
// console.log(`Now holding ${service.getData().length} people`);

// console.log("\n--- Network down (unresolvable host) ---");
// const offline = new DataService();
// await offline.fetchData("https://randomuser.invalid/api/");
// console.log(`getData() after failure: ${offline.getData().length} people`);

// console.log("\n--- Very slow (1 ms timeout) ---");
// await new DataService().fetchData(API_URL, 1);

// console.log("\n--- Service down (HTTP 503) ---");
// await new DataService().fetchData("https://httpbin.org/status/503");

// console.log("\n--- Not JSON ---");
// await new DataService().fetchData("https://httpbin.org/html");
