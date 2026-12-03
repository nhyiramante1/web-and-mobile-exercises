# Items list from a JSON API

An Expo app that fetches a list of items (id, title, description, category, price) when it starts and shows the
title, category and price of each. The response is checked with type guards before it reaches the screen.

Built for a Software Engineering course taught by Prof. Victor Norman, Calvin University, Fall 2026.
My work: the app, the type guards and the notes below.

![Item list on my phone](screenshot.png)

The item data is in this repository at `data/items.json` and is loaded from its raw GitHub URL.

## Run it

```sh
npm install
npx expo start
```

## How the code uses Promises, JSON, hooks and HTTP

### Promises

`fetch(ITEMS_URL)` and `response.json()` each return a Promise, and `await` inside the async function `getItems` pauses that function until the Promise resolves and hands back the actual value, while a rejected Promise makes `await` throw so the surrounding `try/catch` can handle it.

- Every async function returns a Promise, so `getItems` returns a `Promise<void>`. `Index` is an ordinary component that returns JSX, so it is not async.
- Without `await`, I would get the Promise object itself instead of the response or the parsed data.
- `await` only pauses `getItems`, not the whole app.
- `catch` is tied to Promises because `await` turns a rejected Promise into a thrown error, which is what `catch` catches.

### JSON

The server sends JSON text, `response.json()` parses it into a JavaScript value, and my `isItem` and `isItemArray` functions check that this value really is an array of `Item` before `setData` is called, instead of just trusting an `as Item[]` assertion.

- We expect the server to send JSON but cannot know it, so the parsed result is typed `unknown`.
- A type assertion (`as Item[]`) only tells TypeScript to trust me, so it is not defensive enough.
- `isItem` first checks that the value is a non-null object, then uses `Reflect.get` to read each field and compares its `typeof` against the expected type, joined with `&&`.
- `isItemArray` checks `Array.isArray(value)` and then `value.every(isItem)`, which needs a boolean from each item.
- Both are type guards (`value is Item[]`), so after the `if (!isItemArray(json)) throw` check, TypeScript treats `json` as `Item[]` and `setData(json)` type checks.
- `every` means one bad item rejects the whole list.

### Hooks

`useState` gives me a value and a setter (`isLoading` with `setLoading`, and `data` with `setData`) so that React remembers them between renders and re-renders the screen when a setter is called, and `useEffect` with an empty dependency array runs `getItems` once, after the first render, so the fetch happens when the app starts.

- `useState(true)` lets TypeScript infer a boolean. `useState<Item[]>([])` needs the explicit type because an empty array alone has no item type to infer.
- `useEffect` is given a function and React decides when to call it, which is after the component renders. If I called `getItems()` directly in the component body, it would run during every render.
- The empty `[]` means the effect has no dependencies, so it runs only once.

### HTTP methods

I pass `fetch` only a URL and no options object, so it makes a GET request, which asks the server for the items without changing anything on it.

- Sending data would need the options object with `method: 'POST'`, headers and a body, as the tutorial shows. This app does not do that.

## What happens when the URL is wrong

The app never crashes: in all three cases the error is caught and logged with `console.error` and the list stays empty, but each case fails at a different point.

1. **A file that does not exist (`nope.json`).** The server replies with a 404 and an HTML error page. `fetch` itself succeeds, because it only rejects on a network failure and not on an HTTP error status. The failure comes at `response.json()`, which cannot parse HTML and throws a parse error, and because that throw jumps straight to `catch`, my `isItemArray` check on the next line never runs.
2. **A host that does not exist.** `fetch` cannot connect, so its Promise rejects and `catch` logs the network error.
3. **Valid JSON with the wrong shape.** I tested this by changing the price check in `isItem` from `number` to `string`. That check always fails, so `isItem` and `isItemArray` return false and my own `Error('Server returned invalid item data')` is thrown.

The user sees only an empty list in each case, because the error goes to the console and nothing is shown on screen.
