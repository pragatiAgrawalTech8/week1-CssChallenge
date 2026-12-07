# CSS Challenge

## Objective
Three small exercises that practise modern CSS layout and animation: a Flexbox card row, a CSS Grid gallery and a simple animation component. Built as Week 1, Task 3 of the WeIntern web development internship.

## Tech Stack
- HTML5 (semantic elements)
- CSS3 (Flexbox, Grid, CSS variables, transitions, keyframes, media queries)

No JavaScript or external libraries are used.

## Features

### 1. Flexbox Layout
- 3 cards in one row on desktop
- Cards stack vertically on screens 768px and below
- Uses `justify-content`, `align-items`, `gap` and flexible widths (`flex: 1 1 0`)
- Hover effect on each card

### 2. Grid Layout
- Dashboard-style layout with 6 items
- Columns defined with `repeat()`
- 3 columns on desktop, 2 columns at 768px and below, 1 column at 480px and below
- Equal spacing and consistent card styling

### 3. Animation
- Button hover animation using `transition` and `transform`
- Loading spinner using `@keyframes`
- Respects `prefers-reduced-motion` for users who prefer less movement

## Folder Structure
```
css-challenge/
├── index.html
├── css/
│   └── style.css
|___script.js
├── screenshots/
└── README.md
```

## How to Run
1. Download or clone this repository.
2. Open `index.html` in any browser.

Optional: open the folder in VS Code and use the Live Server extension.

## Live Demo
https://week1-csschallenge.vercel.app/

## Screenshots

**Flexbox layout (desktop)**

![Flexbox desktop](screenshots/flex-desktop.png)

**Flexbox layout (mobile)**

![Flexbox mobile](screenshots/flex-mobile.png)

**Grid layout**

![Grid layout](screenshots/grid-layout.png)

**Animation demo**

![Animation demo](screenshots/animation-demo.png)

## Author
Pragati Agrawal
- GitHub: https://github.com/pragatiAgrawalTech8/week1-CssChallenge
- LinkedIn:https://www.linkedin.com/in/pragati-agrawal-tech5/