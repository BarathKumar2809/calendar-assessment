
📅 React + TypeScript Calendar Component

This project implements a fully reusable, tested, and accessible Calendar component built using React, TypeScript, Vite, Vitest, and React Testing Library.

It was developed as part of a technical assessment and fulfills all required criteria, including correct calendar rendering, alignment, test coverage, and clean component-based architecture.

The Calendar accepts a single date prop and renders:

The correct month and year

The weekday header (Sun → Sat)

A complete 6×7 grid (42 cells) — industry standards

Greyed-out dates from previous and next months

A visually highlighted selected date

Accessible grid semantics (for screen readers)

This README explains everything required to install, run, test, understand, and evaluate the project without any external help.

📦 Technology Stack
Feature	Library / Tool
UI Framework	React 18
Language	TypeScript
Build Tool	Vite
Test Runner	Vitest
Component Testing	React Testing Library
DOM Matchers	@testing-library/jest-dom
Browser Emulation	jsdom
Styling	Plain CSS (fully customizable)
🎯 Project Goals

This project satisfies the assessment requirements:

✔ Reusable Calendar component
✔ Takes a date prop
✔ Displays month + year
✔ Displays weekday names
✔ Renders correctly aligned month grid
✔ Highlights selected date
✔ Includes component-level tests
✔ Clean code structure
✔ Proper TypeScript usage
✔ Clear separation of concerns
✔ Modern and neat UI

🚀 Getting Started

If you are accessing this project from GitHub, follow these steps exactly.

1️⃣ Clone the repository
git clone "the link given in my gmail"
# ↑ Replace this with your actual GitHub repo URL

2️⃣ Navigate into the project folder
cd <project-folder-name>
# ↑ Replace with the folder name created after cloning

3️⃣ Install dependencies
npm install

4️⃣ Start the development server
npm run dev


You should see output similar to:

➜  Local:   http://localhost:5173/


Open that URL in your browser.

🧪 Testing (Vitest + React Testing Library)

This project includes full component tests using:
Vitest + React Testing Library + jsdom + jest-dom.

Everything is already configured — just run:

▶️ Run tests
npm run test


✔ These tests verify:

The correct month and year are rendered

Weekday labels (Sun–Sat) appear

Exactly 42 grid cells are rendered

Current month dates render in full color

Previous/next-month dates are greyed out

The selected date receives the highlight class

All date logic is correct

Accessibility roles exist (role="grid", role="gridcell")

🧪 Testing Setup Details (Full Explanation)
✔ Vitest configuration (vite.config.ts)
test: {
  environment: "jsdom",
  globals: true,
  setupFiles: "./src/setup-test.ts",
  include: ["src/**/*.test.tsx"],
}

✔ jsdom

Provides a fake browser so tests can render actual React components.

✔ jest-dom

Loaded via:

import "@testing-library/jest-dom";


This adds helpful assertions:

toBeInTheDocument()

toHaveClass()

toHaveAttribute()

toBeVisible()

✔ React Testing Library

Used to render <Calendar /> and query DOM elements like:

getByText

getAllByRole

getByLabelText

All tests test real UI, not implementation details.

📁 Project Structure (Fully Explained)
src/
  components/
    calendar/
      calendar.tsx              # Main Calendar component
      calendar-header.tsx       # Renders month + year
      calendar-weekdays.tsx     # Renders weekday labels
      calendar-grid.tsx         # Renders the 6×7 date grid
      calendar-daycell.tsx      # Single day cell (selected / greyed)
      calendar-utils.ts         # Pure date & grid helper functions
      calendar.css              # Calendar styling
      types.ts                  # TypeScript interfaces
      tests/
        calendar.test.tsx       # Component tests
  App.tsx                       # App entry using Calendar
  main.tsx                      # Vite entry
  setup-test.ts                 # Loads jest-dom for tests
vite.config.ts                  # Vite + Vitest config
package.json                    # Dependencies & scripts
tsconfig.json                   # TypeScript configuration

🧠 Component Architecture
✔ Main component: Calendar

Responsible for:

Receiving the date prop

Calculating month/year

Getting weekday labels

Generating the full 42-day grid

Passing data to child components

✔ calendar-utils.ts

Contains pure functions:

getMonthName()

getWeekdayLabels()

getMonthGrid() — generates the 42-cell calendar

isSameDay()

dateYMD() helper

Isolated for readability and testability.

✔ Child Components
Component	Responsibility
CalendarHeader	Renders month + year
CalendarWeekdays	Renders weekday names
CalendarGrid	Renders all day cells
CalendarDayCell	Renders individual date box
📘 Usage Example

Inside App.tsx:

import Calendar from "./components/calendar/calendar";
import { dateYMD } from "./components/calendar/calendar-utils";

// Example:
<Calendar date={dateYMD(2025, 11, 15)} />;


This will render a calendar for November 2025 and highlight 15th.

🎨 UI / UX

This calendar UI is designed to be:

Clean

Modern

Minimal

Professional

Easy to read

Mobile-friendly

Smoothly animated

Selected date:

Gradient background

Glow effect

Bold styling

Out-of-month dates:

Softer grey color

🛠 Development Notes

Consistent 42-cell layout (6 rows × 7 columns)

Pure functions for all date calculations

Stateless and reusable components

TypeScript used throughout

No unnecessary libraries

CSS can be swapped with Tailwind or Modules

✔ Summary for Reviewers

This project demonstrates:

Reusable, prop-driven component architecture

Strong React + TypeScript ability

Clean separation of concerns

Accurate calendar logic

Professional UI styling

Accessibility (grid roles + aria attributes)

Full component test coverage

Simple setup and easy-to-run project

To run:

npm install
npm run dev
npm run test


Everything needed is included here.