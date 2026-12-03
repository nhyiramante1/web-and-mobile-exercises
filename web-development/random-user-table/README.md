# Project

Built for a Web Development course taught by Prof. Victor Norman, Calvin University, Fall 2026.
Starter code by Prof. Victor Norman. My work: everything else in this folder.
A page that fetches 10 random people from the [randomuser.me](https://randomuser.me) REST API on
each click of **Fetch Data** and appends them to a table. The code is split into a service layer
(`dataService.ts`) that retrieves the data and a display layer (`populateTable.ts`) that formats
it and adds the table rows.

## Running it

```bash
npm install
npm run dev
```

## What I Learned

### TypeScript operators and types

**Non-null assertion (`!`).** The non-null assertion tells the compiler: trust me, the value that
comes before this character is not null. With strict mode turned on, if I hadn't put the `!` after
`document.querySelector<HTMLButtonElement>("#fetch-data")` in `main.ts`, TypeScript would complain
that the result could be `null`, because it can't know there will be a button element with that
ID. The assertion tells TypeScript to trust that it's going to be there.

If the assertion wasn't there, the code would still run, but TypeScript would complain, and
depending on the build settings the build might not even run, because `npm run build` runs `tsc`
first and stops on type errors. If strict mode was off and I knew the button would always be
there, I'd be totally okay. But if the element really was missing, I'd get a runtime error either
way, whether or not I told TypeScript to trust me, because the `!` only quiets the compiler and
doesn't check anything. The way to actually be safe is a real check in the code.

**Type assertion (`as`) and my validation check.** `as RandomUserResponse` in `dataService.ts` is
a type assertion. Like `!`, it only tells the compiler what to assume and does nothing at runtime,
so I added a validation check right after it. First I check that the type of `data` is an object.
Then I check that `data` isn't nullish: at first I checked `data === null`, but now I check
`data == null`, which catches both `null` and `undefined`. Then I check that its `results` field
is an array. `Array.isArray` handles the case where `data` has no `results` field at all and just
returns `false`, so I don't need optional chaining to check for `results` first. Since I've already
guaranteed `data` is an object, if `results` is not an array we log that the response did not
contain a valid results array.

**Nested object types.** I don't have a formal definition, but basically a type can contain
another named type. For example, `RandomUser` has an `id` field of type `NationalId`, and
`NationalId` is a type I defined earlier, with a `name` that is a string and a `value` that is a
string or `null`.

**Union types.** `string | null` is a union type: the value can be either one. `Gender`
(`"male" | "female"`) and `postcode: number | string` are union types too.

**Interfaces and optional fields.** Most of the shapes in `types.ts` are `interface`s. `Gender`
stays a `type` because a union can only be written as a type alias. `RandomUserResponse` has
optional fields (`results?`, `info?`, `error?`) because the API sends `results` and `info` when it
succeeds and only `error` when it fails. Because `results` is optional, TypeScript only lets me
push `data.results` into `people` after the `Array.isArray` check proves it's there.

**Parameter and return types.** With strict mode, parameters have to be typed, and I also gave
every function a return type, even functions that return promises. A promise can be
`Promise<void>`, `Promise<string>`, or whatever. A promise is `void` if the function doesn't return
anything but still takes a while to execute. For example, in my code `fetchData` does a fetch,
which is async, so we have to wait, but when we finish the fetch we don't return what we fetched as
the function's return value. Instead, we use the spread operator to get the contents out of
`data.results` and push them into `this.people`. `people` is a private array defined at the
beginning of the class, and once the data is pushed there we can call `getData()`, which is a
public accessor for the `people` array.

**Generics.** A generic is basically like a factory: one function that we can pass different types
into so it behaves differently. If a generic has type `T` as its parameter type and `T` as its
return type, then `T` can be a `string` in one call and a `number` in another, so the same function
can take a number in one case and a string in another. `querySelector<HTMLButtonElement>` uses
this: I pass in the type of element I expect, and in `populateTable.ts` the same function gets
`HTMLTableSectionElement` for the table body instead.

### How a type defined in one file is used in other files

I have a `types.ts` file with a bunch of types defined in it, and all of them are exported. In
each file where I need a particular type, I just import that particular type, for example
`import type { RandomUser, RandomUserResponse } from "./types";` in `dataService.ts`.
`verbatimModuleSyntax` in `tsconfig.json` requires the `import type` form for things that are only
types, and types are erased when the TypeScript is compiled, so they never reach the browser.

Importing and exporting between files works because these files are ES modules. In `index.html`
the script tag says `type="module"`, which lets `main.ts` use `import`, and Vite follows the
imports from `main.ts` into the other files while compiling the TypeScript to JavaScript.

This next part I'd learned before, but it wasn't immediately clear: the curly braces have to do
with `export` versus `export default`. `populateTable.ts` exports two things, the async function
`addDataRows` and `createRow`, and in `main.ts` `addDataRows` is imported inside curly braces.
Curly braces are for named exports; something exported with `export default` is imported without
curly braces. My project only uses named exports.

### Other interesting code

**async and await.** Every function that uses `await` has to be marked `async`. In `fetchData`
there are two awaits: one waits for the response to come back from the fetch URL, and one waits
for the response to be converted to JSON. If I didn't await `fetch`, `response` would be a promise
instead of the actual response, so the status check would fail and nothing would happen. If I
didn't await `response.json()`, `data` would be a promise that hasn't finished, so it wouldn't
have a `results` field, the validation check would fail, and nothing would be pushed to `people`.

**Error handling.** `response.ok` only comes into play if the server exists. If the server exists
but the page doesn't, we get a response with an error status code that isn't 200, so `response.ok`
is false and we log the status. If the server doesn't exist at all, `fetch` throws, and we catch
it with the last `else`, which logs "request failed (network down or service unreachable)".

**Template literals.** `formatAddress` in `populateTable.ts` returns a string built with a template
literal: a string in backticks where I can put JavaScript expressions inside `${ }`, like
`${street.number}`, and they get filled in with their values.

**Arrow functions.** The three formatting helpers in `populateTable.ts` (`formatName`,
`capitalize`, and `formatAddress`) are arrow functions stored in `const`s. Each one is a single
expression, so the arrow function returns it without needing `return` or curly braces.

**`textContent` instead of `innerHTML`.** `textContent` is safer than `innerHTML`. `innerHTML`
parses the string as HTML, so if the API ever sent back something like
`<img src="x" onerror="...">`, the browser would run it as code. That is a cross-site scripting
(XSS) attack. `textContent` puts the string in as plain text, so nothing in it can run.

**Object destructuring.** We have an object with a bunch of fields in it, and instead of calling
`rowData.gender`, `rowData.dob`, and so on, in `createRow` I write
`const { name, gender, location, dob, phone, picture } = rowData;` and then use the fields
directly. I also destructure in the parameters of `formatName` and `formatAddress`. The new
variables point to the same values as the fields. For an object like `name`, that means the same
object, not a copy, so changing `name.first` would also change `rowData.name.first`. `const` only
stops me from reassigning the variable itself.

### Anything else from the HTML, CSS, or TypeScript

From `tsconfig.json`:

- `noEmit: true` means `tsc` doesn't output JavaScript; it only type-checks, and Vite does the
  actual compiling.
- `strict` turns on extra checks, like checking for values that might be `null`.
- `noUnusedLocals` is a linting check: if I create a variable, I should use it, or the check
  complains.
- `noUnusedParameters` is the same for function parameters: every parameter I declare has to be
  used.
- `erasableSyntaxOnly` only allows TypeScript syntax that can be turned into JavaScript just by
  removing the types, instead of TypeScript having to generate new JavaScript.
