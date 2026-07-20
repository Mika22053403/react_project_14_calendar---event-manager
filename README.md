# 📅 Project 14 – Calendar & Event Manager

A responsive **Calendar & Event Manager** built with **React**, **TypeScript**, and **Vite**. The application allows users to manage events through an intuitive monthly and weekly calendar interface with support for recurring events, drag-and-drop scheduling, and persistent storage.

---

## 📌 Features

### Core Features

- 📆 Monthly calendar view
- 📅 Weekly calendar view
- ⏪ Previous/Next month & week navigation
- 📍 Highlight current date
- ➕ Add new events
- ✏️ Edit existing events
- 🗑️ Delete events
- 🎨 Custom event colors
- ⏰ Start and end time selection
- 📝 Event descriptions
- 💾 LocalStorage persistence

### Bonus Features

- 🔄 Recurring events (Daily, Weekly, Monthly)
- 🖱️ Drag & Drop event rescheduling
- 📱 Responsive design
- ♿ Keyboard accessibility
- ✅ Unit testing with Vitest

---

## 🛠️ Tech Stack

- React 19
- TypeScript
- Vite
- Context API
- CSS Modules
- date-fns
- UUID
- Vitest
- React Testing Library

---

## 📂 Folder Structure

```
src/
│
├── components/
│   ├── Calendar/
│   ├── DayCell/
│   ├── EventCard/
│   ├── EventModal/
│   └── Header/
│
├── context/
│   ├── EventContext.tsx
│   └── EventContext.test.tsx
│
├── hooks/
│
├── styles/
│
├── test/
│   └── setup.ts
│
├── tests/
│
├── types/
│   └── Event.ts
│
├── utils/
│   ├── calendar.ts
│   ├── recurring.ts
│   └── recurring.test.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/project_14_calendar-event-manager.git
```

### 2. Navigate into the project

```bash
cd project_14_calendar-event-manager
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

## 🧪 Running Tests

Run all unit tests:

```bash
npm test
```

Expected output:

```
✓ Test Files 5 passed
✓ Tests 10 passed
```

---

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be generated inside the **dist/** folder.

---

## 🎯 How to Use

1. Open the application.
2. Navigate between months or weeks.
3. Click any date to create a new event.
4. Fill in:
   - Event title
   - Description
   - Start & end time
   - Color
   - Recurring option
5. Save the event.
6. Click an existing event to edit or delete it.
7. Drag and drop events to another date to reschedule them.

---

## 🏗️ Design Decisions

- **React Context API** was used for global event management.
- **CSS Modules** provide locally scoped component styles.
- **date-fns** simplifies date calculations and formatting.
- **LocalStorage** ensures event persistence without a backend.
- Components are organized using a reusable and modular architecture.
- Event CRUD operations are centralized within the context for maintainability.

---

## 📖 Assumptions

- Events are stored locally in the browser.
- Events are associated with a single calendar date.
- Drag-and-drop updates only the event date.
- Users may create multiple events on the same day.
- No authentication or backend integration is required.

---

## ♿ Accessibility

- Keyboard navigation support
- Focus states for interactive elements
- Semantic HTML
- Accessible buttons and form controls
- Escape key closes the event modal

---

## 📱 Responsive Design

The application is optimized for:

- Desktop
- Laptop
- Tablet
- Mobile devices

Responsive layouts are implemented using CSS Modules and media queries.

---

## 🧪 Testing

Unit tests include:

- Event Context
- Event Card
- Calendar
- Header
- Recurring event utilities

Testing tools:

- Vitest
- React Testing Library
- Jest DOM

---

## 🚀 Future Improvements

- Google Calendar integration
- Event reminders & notifications
- User authentication
- Cloud database synchronization
- Search and filtering
- Event categories
- Multi-day events
- Time zone support

---

## 📸 Screenshots

Add screenshots here after running the application.

Example:

```
screenshots/
├── home.png
├── event-modal.png
├── week-view.png
└── drag-drop.png
```

---

## 📊 Project Highlights

- React + TypeScript
- Context API State Management
- Modular Component Architecture
- Monthly & Weekly Calendar Views
- Drag & Drop Support
- Recurring Events
- LocalStorage Persistence
- Responsive UI
- Accessible Design
- Unit Tested
- Production Build Ready

---

## 👨‍💻 Author

**Arosree Satapathy**

React.js Internship Project – **Project 14: Calendar & Event Manager**

---

```

```
