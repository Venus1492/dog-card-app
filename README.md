# Top Dogs

A dog gallery built with React to practise components, hooks and data fetching.

**Live demo:** 
[Top Dogs](https://venus1492.github.io/dog-card-app/)

## Features

- Add your own dog or a random one
- Like, favourite and delete dogs
- Preview a dog by breed
- Dogs are saved in the browser (localStorage)
- Show or hide a live clock
- Responsive layout

## Built with

- React
- Vite
- Tailwind CSS
- [Dog CEO API](https://dog.ceo/dog-api/)

## Run it locally

```bash
npm install
npm run dev
```

## What I learned

- Building reusable components to keep the UI tidy
- Styling with Tailwind, using variants and sizes
- Using `useState` to hold data that updates the screen
- Using `useEffect` to sync the tab title, localStorage and clock timer.
- Passing data and functions down with props
- Lifting state up to share it between components
- Handling loading and error states
- Controlled inputs, where state sets the value and `onChange` updates it