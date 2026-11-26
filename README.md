# GradeSpace — Student Grade Calculator

A responsive, browser-based semester grade calculator built with HTML, CSS and vanilla JavaScript. It gives students a simple dashboard to enter marks, see subject grades and track an overall percentage.

## Subjects included

The first launch includes these semester subjects:
- GitHub
- EVS
- Signal Transformation
- Data Science
- Programming for AI
- Machine Learning

You can add more subjects, update marks or remove subjects.

## Features

- Overall percentage based on total obtained marks divided by total maximum marks
- Estimated CGPA using a simple percentage ÷ 9.5 conversion (indicative only)
- Subject-wise grades and pass/review status
- Input validation to prevent negative marks or marks above the maximum
- Browser local storage to retain entries on the same browser
- Responsive layout and light/dark theme
- No framework, build step or server required

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Choose **Add marks** next to a subject, enter marks and save.

## Grade bands

| Percentage | Grade |
| --- | --- |
| 90–100 | A+ |
| 80–89 | A |
| 70–79 | B |
| 60–69 | C |
| 50–59 | D |
| Below 50 | F |

These grade bands are illustrative. Check your institution's official grading policy before using them for formal results. The CGPA is also an estimate, not an official university conversion.

## Project structure

```
student-grade-calculator-full/
├── index.html
├── styles.css
├── app.js
├── README.md
├── LICENSE
└── docs/
    ├── FEATURES.md
    ├── GRADING.md
    └── TESTING.md
```

## Tech stack

- HTML5
- CSS3 (responsive layout)
- JavaScript (DOM, validation and localStorage)

## Author

Created as a student project by [aayush-art20](https://github.com/aayush-art20).
