# 06 - Contact form

|                 |                                                                          |
| --------------- | ------------------------------------------------------------------------ |
| Source          | [Frontend Mentor](https://www.frontendmentor.io/use-cases/react-projects) |
| Difficulty      | Junior |
| Access          | Free |
| Challenge brief | https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj |
| Status          | **In Progress** 🚧 |

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI collaboration](#ai-collaboration)
- [Getting started](#getting-started)
- [A note on assets](#a-note-on-assets)

## Overview

A solution to the
[Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj),
built as part of the [React Challenges](../../README.md) monorepo with the
repository's standard stack: **Vite + React (JavaScript)**, styled with
**Tailwind CSS**.

The focus of this project is controlled inputs, validation, accessible error
messages, and submit states.

### The challenge

Users should be able to:

- Complete the form and see a success toast message upon successful submission
- Receive form validation messages if:
  - A required field has been missed
  - The email address is not formatted correctly
- Complete the form only using their keyboard
- Have inputs, error messages, and the success message announced on their screen reader
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

<!-- Add a screenshot of the finished form, e.g. ![](./screenshot.jpg) -->

### Links

- Solution URL: _add repository link here_
- Live site URL: _add deployed link here_

## My process

### Built with

- Semantic HTML5 markup (labels linked with `htmlFor`, `fieldset` and `legend` for the query type)
- [React 19](https://react.dev/) - controlled inputs with `useState`
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) - brand colors defined in `@theme`
- Flexbox and a mobile-first workflow
- ARIA attributes for accessible errors and status messages

### What I learned

- **One shared change handler.** A single `handleChange` can serve text inputs,
  the textarea, the checkbox and the radios, as long as each input's `name`
  matches its key in state. A checkbox's value lives in `event.target.checked`,
  not `event.target.value`.

  ```js
  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setUserInputs((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setInputErrors((prev) => ({ ...prev, [name]: '' }))
  }
  ```

- **Updating object state.** `{ ...prev, [name]: newValue }` copies the old
  object and changes one key. `[name]` means "use the variable's contents as the key".
- **Pass the function, don't call it.** `onChange={handleChange()}` runs during
  render and crashes the page; `onChange={handleChange}` lets React call it on each event.
- **Controlled radios** need `value`, `onChange` and `checked` (a comparison of
  the radio's own value with state).
- **Validation on submit.** `event.preventDefault()` stops the page reload, and
  `noValidate` stops the browser's own popups so my messages show instead.
  State updates are not instant, so I build a local `newErrors` object, loop
  over the required fields, then save it once with `setInputErrors`.
- **Accessibility.**
  - `aria-invalid` says a field is wrong.
  - `aria-describedby` links the input to its error message by `id`.
  - `role="alert"` makes errors announce themselves; `role="status"` does the same politely for the success toast.
  - The `*` is hidden with `aria-hidden` and replaced by `aria-required` on the input (`role="radiogroup"` on the fieldset for the radios).
- **Styling from state.** Tailwind's `aria-invalid:` variant gives invalid
  inputs a red border without any extra logic.

### Continued development

- A stricter email check (it currently only checks for an `@`).
- Clearing the old toast timer when the form is submitted twice quickly.
- Keeping the `role="status"` element on the page permanently so every screen reader announces the toast reliably.
- Testing with a real screen reader instead of only reading the attributes.

### AI collaboration

I used Claude as a mentor while building the form logic. It guided me with
questions and small worked examples instead of writing the solution, and
reviewed the code I wrote. For the styling (Tailwind), I asked it for a short
plan first, approved it, and then reviewed each step. It also applied the
accessibility attributes to the remaining fields and did the final cleanup
when I asked it to.

What worked well: guided hints and reviews of my own code. What didn't: long
explanations, so I added rules to `AGENTS.md` to keep answers short and use
worked examples.

## Getting started

Run from the **repository root** (this is an npm workspace, not a standalone
project):

```bash
npm install
npm run dev --workspace @react-challenges/06-contact-form
```

To build it on its own:

```bash
npm run build --workspace @react-challenges/06-contact-form
```

Or build/preview the whole site (dashboard + every started challenge) with
`npm run build:site` / `npm run preview:homepage`, as described in the
[root README](../../README.md).

## A note on assets

The design files, images, and written brief for this challenge belong to
Frontend Mentor. They are not copied into this repository. See the challenge brief
linked above for the original design reference.
