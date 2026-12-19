## Live Website

[View my Final website](https://rebeccashinyan.github.io/WebDevClass/HW%20%26%20Projects/Final/)

[View documentation]

## Explanation of some of my sourse code

![Reading Progress Bar code explanation](img/readme/reading-progress-bar.png)

onUpdate tells ScrollTrigger which function to run whenever the scroll progress changes.

First, I set start to zero and end to max, so ScrollTrigger tracks how far you’ve scrolled from the top to the bottom of the page.

self.progress gives me a value between zero and one. For example, when it’s zero point four five, the bar is 45 percent full, and the label on the right shows 45 percent.

Finally, onUpdate tells ScrollTrigger to run the updateReadingProgress function whenever the scroll progress changes. That function updates the bar and the percentage together as you scroll.

## Issues I encountered

1. ![Scroll Spy on a short case study](img/readme/scroll-spy-short-case-study.png)

## What I learned in order to accomplish my project

- Turning a Figma design into a responsive website.
  I learned how to use Flexbox, CSS Grid, and media queries to adapt my portfolio for desktop and mobile.
- Using scroll position to guide the reader.
  I learned how to use GSAP ScrollTrigger to show reading progress.
- JavaScript and CSS animations.
  I used JavaScript to control the typing speed and pause between my first and last name, then used CSS to fade in both intro paragraphs together.
- Reusing code across pages.
  For example, I learned how to share one sidebar layout and script across case studies with different numbers of chapters.

## Next steps

-
