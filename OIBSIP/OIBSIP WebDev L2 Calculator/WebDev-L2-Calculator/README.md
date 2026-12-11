# WebDev-L2-Calculator

A calculator built with HTML, CSS and vanilla JavaScript. No libraries.

## Files

- `index.html` – page markup
- `style.css` – styles and the CSS Grid keypad
- `script.js` – calculation logic and event handling

## Run

Open `index.html` in a browser.

## Features

- Display shows the current number and an expression preview (e.g. `12 + 8`).
- Digits 0–9, decimal point (one per number), `+ − × ÷`, `=`, `C`, and `⌫`.
- Operator precedence: `5 + 3 × 2 =` gives `11`.
- Division by zero shows "Cannot divide by 0". The next key press clears it.
- Keyboard: digits, `+ - * /`, `Enter` or `=` to calculate, `Backspace` to delete, `Esc` to clear.

## Test the engine

```powershell
node -e "const c = require('./script.js'); console.log(c.evaluate(['5','+','3','*','2']));"
```

Prints `11`.
