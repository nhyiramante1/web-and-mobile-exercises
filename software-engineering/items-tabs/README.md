# Items app with tabs, details and delete

An Expo app with bottom tabs, a details screen and delete, sharing the item list through React Context. It
loads the list when the app starts, shows a spinner while loading and offers "Try again" on failure.

Built for a Software Engineering course taught by Prof. Victor Norman, Calvin University, Fall 2026.
My work: the app, built on my earlier items apps, and the notes below.

![The app](screenshot.png)

## Run it

```sh
npm install
npx expo start
```

## Notes

### Context, or state passed down as props
Another option would be to just use `useState` in a parent component and pass the data down through props. I would stick with Context for this app because we have multiple screens that need access to the same items and the `deleteItem` function.

Context makes it easier to share that data without having to pass props through multiple components. Since the app is pretty small, I don't think we need anything more complicated.

### When the data loads
The app loads the item data when it first starts, using the `useEffect` hook in `ItemProvider`. Since the provider wraps the whole app, the data starts loading right away rather than waiting until we open the Items tab.

While the data is being fetched, `isLoading` is true, so the app shows a spinner. The effect also depends on an `attempt` variable, which changes whenever the user presses "Try again." This allows the app to fetch the data again if something goes wrong.

### Working with an AI assistant
Claude Code was pretty helpful overall, especially with putting together the structure using my code from A4 and A5. It also helped catch a layout issue where the "Try again" button was getting squashed.

It wasn't perfect, though. The first version of the fetch code caused a lint error (`react-hooks/set-state-in-effect`), so that part had to be reworked.

Overall, it saved me time, but I still had to check its code and fix a few things to make sure everything worked properly.
