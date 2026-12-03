# CSS styling

Built for a Web Development course taught by Prof. Victor Norman, Calvin University, Fall 2026.
Starter code by Prof. Victor Norman. My work: everything else in this folder.

![The styled page](docs/screenshot.png)

Nhyira Mante

## Part 1: Menu System Observations

The nav items are `<a class="tbm-link level-1 tbm-toggle">` elements inside `<li>`, inside a `<ul class="tbm-nav">`, inside a `<nav>` (display: flex). Font is Montserrat, sans-serif. Each link has margin: 10px 20px (no padding), the gap between items comes from margin, not padding. The nav has data-breakpoint="1200": below ~1200px the items wrap to a second line, and below ~1000px they disappear entirely, replaced by a hamburger-style toggle button. On hover, a colored bar appears under the text without the text shifting, implemented via a border-bottom (3px) that's transparent by default and colored on :hover, so the space is reserved either way. Hovering/clicking a top item like "Academics" also opens a full mega-menu dropdown with grouped columns, though that's not required for this assignment.

When the window is made much wider, the space between the menu items grows from about 1200px up to about 1350px, where it stops. Past that the items stay the same size and stay centered, and the extra width just goes to the dark gradient background on either side.
