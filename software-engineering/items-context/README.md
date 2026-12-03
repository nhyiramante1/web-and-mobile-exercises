# Items app: route parameters to React Context

Refactored an items app from passing whole items through route parameters to sharing them through React
Context, which made the delete feature work.

Built for a Software Engineering course taught by Prof. Victor Norman, Calvin University, Fall 2026.
Starter code by Prof. Victor Norman: the original items app. My work: the refactor to Context and the notes below.

![The app](screenshot.png)

## Run it

```sh
npm install
npx expo start
```

## Notes

### Why the original app could not delete
The function that ran when the Delete button was pressed only did a
`console.log`, so there was no code that actually removed the item. Even if it
had tried, both the index and details screens read straight from `items.json`,
so each screen had its own copy of the data and there was no shared, changeable
state for a delete to update.

### Adding and updating items
I'd extend the context. `ItemContextType` would gain `addItem` and `updateItem`
alongside `deleteItem`, and I'd implement both in the provider the same way
`deleteItem` is implemented: with `setItems`, wrapped in `React.useCallback` so
the functions don't get rebuilt on every render. `addItem` would put the new
item onto the end of the existing list, and `updateItem` would return a list
where the item with the matching id is replaced by the updated version, in the
same style that `deleteItem` returns a list with the matching id filtered out.

I'd then add a form screen for entering the fields and call those functions
from it. Because every screen already reads from the context, both screens
would update automatically.

### Route parameters, before and after
No. The old version passed the whole item through the URL as a JSON string
(`itemString`). That puts data in a place meant for identifiers: it makes the
URL long, the copy it carries can go stale, and it creates a second source of
truth alongside the JSON file.

The new version passes only the `id` and looks the item up in the context. That
follows the practice of keeping parameters to short, stable identifiers and
reading the data itself from shared state.

### Why deleteItem uses useCallback
`useCallback` keeps the same function object across re-renders instead of
building a new one each time. If the dependency array had values in it, React
would rebuild the function whenever those values changed, but the array is
empty, so it never has to. This matters because a new function identity would
look like a changed prop to any child component receiving it, causing
re-renders that aren't needed.

### Is it a refactor?
Mostly. Refactoring means changing internal structure without changing external
behaviour, and the screens look and navigate exactly as they did before. What
changed is where the data lives. But it isn't purely refactoring, because the
behaviour did change: delete now works when it didn't before. The restructuring
was the refactor, and working delete was the feature that restructuring made
possible.

### Expo SDK version
This project was pinned to Expo SDK 53, which the current Expo Go cannot load,
because iOS only supports the latest version, SDK 57. I upgraded the project to
SDK 57 so it could run on a physical device for the screenshot. Only
`package.json` and `package-lock.json` changed as a result, and no application
code was affected.
