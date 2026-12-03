# Inline and dialog hints

Built for a Web Development course taught by Prof. Victor Norman, Calvin University, Fall 2026.
Starter code by Prof. Victor Norman. My work: everything else in this folder.

![A hint opened inline](docs/screenshot.png)

Nhyira Mante

## What this is

A single page (`index.html`) with two hint blocks. Each one can be opened two ways:

- **Show hint**, reveals the hint text inline, right under the button, indented and boxed.
- **Show as dialog**, opens the same hint in a native `<dialog>` popup, closable by its own Close button or by clicking anywhere outside it.

Both mechanisms work for any number of hint blocks without editing the JavaScript, adding a third or fiftieth `.hint` block to the HTML wires itself up automatically.

## AI use

Used AI to reason through the code and explain the goals of the assignment. I also used AI to examine the particularly important lines of code for this assignment and explain them. 
AI was also used to format my comments after I had written them out fully. 

## What I learned inspecting my own code

CSS on this page lives in a `<style>` element in the `<head>`. That's one of three places CSS can go: an external `.css` file linked from `<head>`, an internal `<style>` block like this one, or inline on individual elements. Inline is the one to avoid for anything beyond a one-off, since it's the hardest to maintain.

**Why the loop scopes its search to `hint`, not `document`.** The whole page has two `.hint` blocks, each containing its own toggle button, hint content, dialog button, and `<dialog>`. The `forEach` loop runs once per `.hint` block, the instant the page loads, not "once per click," and not sequentially as if each hint block were loading on its own. Inside each pass, `hint` is one specific block, so `hint.querySelector(".hint-toggle")` only searches *inside that block*. I was initially confused by why clicking one hint's button never affects the other hint's content. The lesson: every button gets wired in advance to a `content`/`dialog` variable that was found by searching only its own block.

I initially assumed the button and its content were connected because their class names both contain the word "hint", `hint-toggle` and `hint-content` looking related. Later I realized there was actually a parent div with class `hint` wrapping both `hint-toggle` and `hint-content`, and so `querySelector` could be run on that parent to find my target within its subtree.


**Why the loop makes this scale.** Before I understood the loop, I could imagine wiring the two hints by hand, grabbing `document.querySelectorAll(".hint-toggle")[0]` and `[1]` separately. That would work for exactly two hints, but a third hint added later would do nothing until I went back and wrote a third block by hand. `forEach` replaces that manual repetition: it runs its function once for every item already in the list it's given, however many that turns out to be, so the number of hints on the page and the number of times the wiring logic runs always stay in sync automatically.

**The `<dialog>` element is hidden more "natively" than the hint-content div.** The hint content div is hidden because I put the `hidden` attribute on it myself, nothing prevents me from forgetting that. I realized a `<dialog>` element must come with its own hidden/shown behavior built into the browser: `showModal()` displays it centered with an automatic dimmed backdrop, `close()` hides it again, and neither had to be built by hand.

**Why closing the dialog needed two different listeners, not one.** The Close button's own click listener needs no condition, any click that reaches that specific button should always close the dialog, full stop. The dialog's own click listener is answering a different question: "did this click land outside the visible content?" Clicking something *inside* the dialog, a paragraph, even the Close button itself, reports that inner element as `event.target`. Only a click that lands on the dimmed backdrop area, outside the dialog's own content box, reports the `<dialog>` element itself as the target. Checking `event.target === dialog` is what tells those two cases apart, and it's why that check exists on the dialog's listener but not on the Close button's.
