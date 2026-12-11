# To-Do List

A simple to-do list in the browser. It is built with HTML, CSS and plain JavaScript, with no libraries.

## Features

- Add a task with the text box and the Add Task button, or press Enter. Blank tasks are not added.
- Pending and Completed lists, each with a count.
- Complete or Undo a task. Completed tasks are struck through.
- Edit a task in place. Press Save or Enter to keep the change, or Cancel or Escape to discard it.
- Delete a task.
- Each task shows when it was added and, if completed, when it was completed.
- Tasks are saved in the browser's local storage, so they are still there after a refresh.
- The layout works on desktop and on phones.

## Files

- `index.html`: page structure
- `style.css`: styles
- `script.js`: task logic and saving
- `README.md`: this file

## Running it

Open `index.html` in a browser. No install or internet connection is needed.

## Notes

- Tasks are saved per browser. Clearing site data or using another browser will not show them.
- Task text is inserted as plain text, so typing HTML into a task shows it as written.
- Tasks are limited to 200 characters.
