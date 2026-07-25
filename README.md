# Kanban Board

A simple Kanban board built with React to manage tasks and keep track of their progress.

You can create tasks, edit them, delete them, search for specific tasks, and move them between different stages using drag and drop.

## Features

* Add new tasks
* Edit existing tasks
* Delete tasks
* Search tasks using the search bar
* Drag and drop tasks between columns using `@dnd-kit`
* Organize tasks based on their current status
* Set priorities
* Save tasks using Local Storage

The board currently includes three stages:

* **To Do**
* **In Progress**
* **Done**

## Tech Stack

* React
* JavaScript
* Vite
* CSS
* `@dnd-kit/core` for drag-and-drop functionality

## Project Structure

```text
src/
├── components/
│   ├── AddTask.jsx
│   ├── Board.jsx
│   ├── Column.jsx
│   ├── SearchBar.jsx
│   └── TaskCard.jsx
│
├── App.jsx
├── App.css
└── main.jsx
```
```

The app will be available on the local URL provided by Vite.

## How It Works

New tasks are added to the **To Do** column by default.

As the task progresses, it can be moved to **In Progress** and then to **Done** using drag and drop.

The search bar can be used to quickly find a specific task. Tasks can also be edited or deleted directly from the board.

## Drag and Drop

The project uses `@dnd-kit/core` to handle drag-and-drop interactions.

This allows tasks to be moved smoothly between the different columns of the Kanban board.

## Future Improvements

Some features I plan to add in the future:

* Add due dates
* Add labels and tags
* Add dark mode
* Add user authentication
* Add backend and database support
* Add multiple Kanban boards

## Author

**Nikhil Multani**

B.Sc. (Hons.) Computer Science & Data Analytics
Indian Institute of Technology Patna
