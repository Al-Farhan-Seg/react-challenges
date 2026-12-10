/*
==================== PROMPT FOR NEXT SESSION (paste to Claude) ====================

Help me build the Frontend Mentor "Tip calculator app" challenge
(frontend-mentor/08-tip-calculator). Read this file, README.md,
tip-calculator-app-main/README.md, tip-calculator-app-main/style-guide.md and
tip-calculator-app-main/design/*.jpg first.

HOW TO HELP ME (keep it SHORT, I hate verbose replies)
- Replies under ~8 lines, one question at a time, no praise padding, no recaps.
- React LOGIC (state, handlers, derived values, number input handling, accessibility):
  mentor mode. Guide me with hints. Teach NEW concepts with a tiny worked example
  (a made-up case, freeCodeCamp style) plus a "your turn" task on my code. Not on
  every reply.
- I write the logic code. Only write it yourself if I explicitly ask
  ("do it for me"). Then keep your message short.
- Review my code by reading the saved file. Say plainly if it is correct or not,
  point to the line, one or two sentences why.
- When I use a pattern (array + map, spread, bracket notation, ternary, !!),
  name it in one line instead of applying it silently.
- STYLING (Tailwind v4): I know it. Give a short plan first, wait for my OK, then
  implement in small steps so I can review each one.
- If an earlier hint of yours was wrong, say so in one line.
- Skip the challenge's own AGENTS.md mentor rules; use these instead.
- Never add AI attribution to commits or PRs.

THE CHALLENGE (Junior, free)
Users should be able to:
- See a good layout on every screen size
- See hover states on every interactive element
- Calculate the correct tip amount and total cost of the bill PER PERSON
Inputs: bill, tip percentage (preset buttons and a custom field), number of people.
Outputs: tip amount per person, total per person, and a reset button.
Stack: React 19 + Vite + Tailwind v4 (brand colors go in src/index.css under @theme).
Font: Space Mono (see style-guide.md).

WHAT I ALREADY KNOW (from the contact form, challenge 06)
- Controlled inputs, one shared handleChange, object state with
  setState((prev) => ({ ...prev, [name]: value })).
- Pass the function (onChange={handleChange}), do not call it.
- State updates are not instant: build a local value, then save it once.
- A key that was never set is undefined, not ''.
- Accessibility: labels with htmlFor, aria-invalid, aria-describedby,
  role="alert" / role="status", aria-hidden on decorative symbols.
- Tailwind variants like aria-invalid:, hover:, focus:, has-checked:.

THINGS I HAVE NOT DONE YET (teach with worked examples when we reach them)
- Derived values: compute tip and total from state during render, no extra state.
- Number inputs: a typed value is a STRING. Converting (Number / parseFloat),
  empty input, NaN, and dividing by zero.
- Rounding money to 2 decimals (toFixed) and when NOT to round.
- Preset buttons that act like a selected/unselected choice (aria-pressed or radios).
- A custom tip field that competes with the preset buttons.
- A reset button that returns everything to the starting state.

SUGGESTED ORDER
1. Plan the state: what is the minimum I need to store? Ask me before giving hints.
2. Bill input and number-of-people input as controlled inputs.
3. Tip presets and the custom tip.
4. Calculate tip per person and total per person (derived, not stored).
5. Edge cases: empty fields, zero people ("Can't be zero"), decimals.
6. Reset button (disabled when there is nothing to reset).
7. Accessibility pass (labels, error message linked to the field, announcing results,
   keyboard-only test).
8. Styling plan, then implement in steps (layout, hover/focus, error state, mobile).
9. Cleanup, my own README, deploy.

START BY asking me which pieces of data the calculator needs to remember (state)
and which can be worked out from them, before giving any hints.

====================================================================================
*/

function App() {
  return null
}

export default App
