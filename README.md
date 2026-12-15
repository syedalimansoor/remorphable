# Remorphable - Learn about morphology by creating your own language!

This project is an educational website for linguistics students and those interested in the field to learn about morphology, one of the branches of linguistics. It is structured as a short course that takes you through the fundamental concepts of morphology, laced with interactive demos and panels where you can visually experiment with the concepts you learn.

The website was created for the capstone requirement of the Bachelor of Arts in Humanities and Digital Technologies programme at the University of Hong Kong. It spans across the fields of linguistics, web development, and user experience design. The project was developed by Syed Ali Mansoor under the supervision of Dr. Edwin Ko.

The website is live at [syedalimansoor.github.io/remorphable](https://syedalimansoor.github.io/remorphable). To read more about the project, please see the [capstone report](https://drive.google.com/file/d/1Mei2-qSekZajyOtCSPh92nIJdyWqxFo5/view?usp=sharing).

## Project structure

The website was built using [Astro](https://astro.build/) and [React](https://react.dev/), with [Tailwind CSS](https://tailwindcss.com/) for styling. The project structure is as follows:

```text
├── public/                   # Static public assets
├── reference/                # Source content, design assets, and style references
├── src/
│   ├── assets/               # Images, icons, and audio files
│   ├── components/           # Reusable React components
│   ├── data/                 # Lesson content and exercise data
│   ├── layouts/              # Shared Astro layouts
│   ├── pages/                # Course lessons and informational pages
│   ├── stores/               # Nanostores for progress and interactive tools
│   ├── styles/               # Global Tailwind and theme styles
│   ├── utils/                # Small reusable helpers
│   └── constants.ts          # Page names and lesson unlock rules
```
