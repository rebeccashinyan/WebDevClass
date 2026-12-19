# Final Project

For my final project, I continued working on the personal portfolio website from my midterm.

## Live Website

[View my Final website](https://rebeccashinyan.github.io/WebDevClass/HW%20%26%20Projects/Final/)

## Project Documentation

- [Final Presentation](WedDev%20Final%20Presentation%20Rebecca%20Wang.pdf)
- [Development Process — GitHub Commit History](https://github.com/rebeccashinyan/WebDevClass/commits/main/HW%20%26%20Projects/Final/)
- [Visual Design and Iterations — Figma](https://www.figma.com/design/Ej6xap7gfjw4K1UvDo419d/Untitled?node-id=220-2&t=u4YjaxmYJqc61ZcR-1)

## Changes and additions to my project

- Redesigned the color palette, visual style, and layouts
- Made each project clickable and added individual case study pages
- Added Scroll Spy and reading progress bars to the case study pages
- Added animation effects:
  - Typewriter animation in the intro section of the About page
  - GSAP ScrollTrigger animations throughout the website
  - Page-load entrance animation in the In Motion section
- Added project category filters using JavaScript so visitors can switch between All, Product Design, and Data Science
- Added hover effects that make each project card lift slightly and its cover image zoom in
- Designed a custom cursor that changes size and appearance over clickable elements
- Improved mobile responsiveness using `mobile.css`

## Explanation of some of my source code

![Reading Progress Bar code explanation](img/readme/reading-progress-bar.png)

First, I set `start` to `0` and `end` to `"max"` so ScrollTrigger tracks scrolling from the top to the bottom of the page.

`self.progress` gives me a value between 0 and 1. For example, when the value is 0.45, the bar is 45% full, and the label on the right displays 45%.

Finally, `onUpdate` tells ScrollTrigger to run the `updateReadingProgress` function whenever the scroll progress changes. This function updates the progress bar and percentage together as the user scrolls.

## Issues I encountered

![Scroll Spy on a short case study](img/readme/scroll-spy-short-case-study.png)

## What I learned in order to accomplish my project

- Turning a Figma design into a responsive website

  I learned how to use Flexbox, CSS Grid, and media queries to adapt my portfolio for desktop and mobile.

- Using scroll position to guide the reader

  I learned how to use GSAP ScrollTrigger to display reading progress.

- JavaScript and CSS animations

  I used JavaScript to control the typing speed and pause between my first and last name, then used CSS to fade in both intro paragraphs together.

- Reusing code across pages

  I learned how to share one sidebar layout and script across case studies with different numbers of chapters.

## Next steps

- Improve the video layout in the In Motion section by removing the black bars around the videos and adjusting their sizing to better fit the grid.
- Continue refining the visual design and layout of my portfolio.
