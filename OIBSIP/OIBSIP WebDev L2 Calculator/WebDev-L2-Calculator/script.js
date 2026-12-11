(function () {
  "use strict";

  // Operator precedence: * and / bind tighter than + and -.
  const OPERATORS = { "+": 1, "-": 1, "*": 2, "/": 2 };

  // Symbols shown on screen for each internal operator.
  const SYMBOLS = { "+": "+", "-": "−", "*": "×", "/": "÷" };

  const DIVIDE_BY_ZERO_MESSAGE = "Cannot divide by 0";
  const RESULT_TOO_LARGE_MESSAGE = "Result is too large";
  const INVALID_EXPRESSION_MESSAGE = "Invalid expression";

  const MAX_DIGITS = 15; // Maximum digits typed into one number.

  class CalcError extends Error {
    constructor(message) {
      super(message);
      this.name = "CalcError";
    }
  }

  function isOperator(token) {
    return typeof token === "string" && Object.prototype.hasOwnProperty.call(OPERATORS, token);
  }

  function isNumberToken(token) {
    if (typeof token === "number") {
      return Number.isFinite(token);
    }
    return typeof token === "string" && token.trim() !== "" && Number.isFinite(Number(token));
  }

  /**
   * Converts an infix token list (numbers and operators, alternating)
   * into Reverse Polish Notation using the shunting-yard algorithm.
   */
  function toPostfix(tokens) {
    const output = [];
    const stack = [];

    for (const token of tokens) {
      if (!isOperator(token)) {
        output.push(token);
        continue;
      }
      // Left-associative: pop operators with greater or equal precedence first.
      while (
        stack.length > 0 &&
        isOperator(stack[stack.length - 1]) &&
        OPERATORS[stack[stack.length - 1]] >= OPERATORS[token]
      ) {
        output.push(stack.pop());
      }
      stack.push(token);
    }

    while (stack.length > 0) {
      output.push(stack.pop());
    }
    return output;
  }

  /**
   * Evaluates an expression given as tokens, e.g. ["5", "+", "3", "*", "2"].
   * Returns a number, or throws CalcError with a user-friendly message.
   */
  function evaluate(tokens) {
    if (!Array.isArray(tokens) || tokens.length === 0 || tokens.length % 2 === 0) {
      throw new CalcError(INVALID_EXPRESSION_MESSAGE);
    }

    // Validate structure: number, operator, number, operator, ..., number
    for (let i = 0; i < tokens.length; i++) {
      const valid = i % 2 === 0 ? isNumberToken(tokens[i]) : isOperator(tokens[i]);
      if (!valid) {
        throw new CalcError(INVALID_EXPRESSION_MESSAGE);
      }
    }

    const stack = [];

    for (const token of toPostfix(tokens)) {
      if (isOperator(token)) {
        const right = stack.pop();
        const left = stack.pop();
        if (left === undefined || right === undefined) {
          throw new CalcError(INVALID_EXPRESSION_MESSAGE);
        }

        let result;
        switch (token) {
          case "+":
            result = left + right;
            break;
          case "-":
            result = left - right;
            break;
          case "*":
            result = left * right;
            break;
          case "/":
            if (right === 0) {
              throw new CalcError(DIVIDE_BY_ZERO_MESSAGE);
            }
            result = left / right;
            break;
          default:
            throw new CalcError(INVALID_EXPRESSION_MESSAGE);
        }

        if (!Number.isFinite(result)) {
          throw new CalcError(RESULT_TOO_LARGE_MESSAGE);
        }
        stack.push(result);
      } else {
        stack.push(Number(token));
      }
    }

    if (stack.length !== 1) {
      throw new CalcError(INVALID_EXPRESSION_MESSAGE);
    }
    return stack[0];
  }

  /**
   * Turns a numeric result into a clean display string.
   * Rounds away floating-point noise (0.1 + 0.2 -> 0.3) and uses
   * exponent notation for very large or very small values.
   */
  function formatNumber(value) {
    if (!Number.isFinite(value)) {
      throw new CalcError(RESULT_TOO_LARGE_MESSAGE);
    }

    let rounded = Number(value.toPrecision(12));
    if (Object.is(rounded, -0)) {
      rounded = 0;
    }

    const magnitude = Math.abs(rounded);
    if (magnitude !== 0 && (magnitude >= 1e12 || magnitude < 1e-7)) {
      return rounded.toExponential(6).replace(/\.?0+e/, "e");
    }
    return String(rounded);
  }

  // State: tokens = finished items (number, operator, ...), entry = number being typed
  // (null right after an operator), justEvaluated = entry holds a result, error = message or null.

  function digitCount(text) {
    return text.replace(/\D/g, "").length;
  }

  function formatExpression(list) {
    return list
      .map(function (token) {
        return isOperator(token) ? SYMBOLS[token] : token;
      })
      .join(" ");
  }

  function createCalculator() {
    const state = {
      tokens: [],
      entry: "0",
      justEvaluated: false,
      error: null,
      note: "",
      completed: null,
    };

    function reset() {
      state.tokens = [];
      state.entry = "0";
      state.justEvaluated = false;
      state.error = null;
      state.note = "";
    }

    // Starts a fresh number after "=" when the user types a digit or decimal point.
    function startFreshAfterResult() {
      if (state.justEvaluated) {
        state.tokens = [];
        state.entry = "0";
        state.justEvaluated = false;
        state.note = "";
      }
    }

    function inputDigit(digit) {
      startFreshAfterResult();

      if (state.entry === null) {
        state.entry = digit;
        return;
      }
      if (state.entry === "0") {
        state.entry = digit;
        return;
      }
      if (digitCount(state.entry) >= MAX_DIGITS) {
        return;
      }
      state.entry += digit;
    }

    function inputDecimal() {
      startFreshAfterResult();

      if (state.entry === null) {
        state.entry = "0.";
        return;
      }
      if (state.entry.indexOf(".") !== -1) {
        return; // Only one decimal point per number.
      }
      if (digitCount(state.entry) >= MAX_DIGITS) {
        return;
      }
      state.entry += ".";
    }

    function inputOperator(operator) {
      if (state.justEvaluated) {
        // Continue calculating with the result.
        state.justEvaluated = false;
        state.note = "";
      }

      if (state.entry === null) {
        // Two operators in a row: replace the previous one.
        state.tokens[state.tokens.length - 1] = operator;
        return;
      }

      state.tokens.push(state.entry, operator);
      state.entry = null;
    }

    function equals() {
      if (state.justEvaluated) {
        return; // Repeated "=" does nothing.
      }

      const list = state.tokens.slice();
      if (state.entry === null) {
        list.pop(); // Ignore a dangling operator at the end.
      } else {
        list.push(state.entry);
      }

      const expression = formatExpression(list) + " =";

      try {
        const value = evaluate(list);
        state.tokens = [];
        state.entry = formatNumber(value);
        state.justEvaluated = true;
        state.note = expression;
        state.completed = {
          expression: formatExpression(list),
          result: state.entry,
        };
      } catch (error) {
        if (!(error instanceof CalcError)) {
          throw error;
        }
        state.tokens = [];
        state.entry = "0";
        state.justEvaluated = false;
        state.error = error.message;
        state.note = expression;
      }
    }

    function backspace() {
      if (state.justEvaluated) {
        reset();
        return;
      }

      if (state.entry === null) {
        // Remove the operator and go back into editing the previous number.
        state.tokens.pop();
        state.entry = state.tokens.pop();
        return;
      }

      state.entry = state.entry.length > 1 ? state.entry.slice(0, -1) : "0";
    }

    /**
     * Handles one key. Accepted keys: "0"-"9", ".", "+", "-", "*", "/",
     * "=", "Backspace", "C". Returns true when the key was recognised.
     */
    function press(key) {
      // Any press after an error starts from a clean state.
      if (state.error !== null) {
        reset();
      }

      if (/^[0-9]$/.test(key)) {
        inputDigit(key);
      } else if (key === ".") {
        inputDecimal();
      } else if (isOperator(key)) {
        inputOperator(key);
      } else if (key === "=") {
        equals();
      } else if (key === "Backspace") {
        backspace();
      } else if (key === "C") {
        reset();
      } else {
        return false;
      }
      return true;
    }

    /** Returns what the screen should show. */
    function view() {
      if (state.error !== null) {
        return { expression: state.note, display: state.error, isError: true };
      }

      let expression;
      if (state.justEvaluated) {
        expression = state.note;
      } else {
        const visible = state.entry === null ? state.tokens.slice() : state.tokens.concat([state.entry]);
        expression = formatExpression(visible);
      }

      let display;
      if (state.entry !== null) {
        display = state.entry;
      } else {
        // An operator was just pressed: show the number it follows.
        display = state.tokens[state.tokens.length - 2];
      }

      return { expression: expression, display: display, isError: false };
    }

    // Returns the last successful calculation once, then forgets it.
    function takeCompleted() {
      const completed = state.completed;
      state.completed = null;
      return completed;
    }

    return { press: press, view: view, reset: reset, takeCompleted: takeCompleted };
  }

  // Keyboard key -> internal key understood by the state machine.
  const KEY_MAP = {
    Enter: "=",
    "=": "=",
    Backspace: "Backspace",
    Delete: "Backspace",
    Escape: "C",
    ".": ".",
    ",": ".",
    "+": "+",
    "-": "-",
    "*": "*",
    x: "*",
    X: "*",
    "/": "/",
  };

  function initCalculator() {
    const calc = createCalculator();
    const expressionEl = document.getElementById("expression");
    const resultEl = document.getElementById("result");
    const buttons = Array.prototype.slice.call(document.querySelectorAll("[data-key]"));
    const historyList = document.getElementById("history-list");
    const historyClearButton = document.getElementById("history-clear");
    const historyToggleButton = document.getElementById("history-toggle");
    const historyPanel = document.getElementById("history-panel");

    const HISTORY_KEY = "calculator-history";
    const HISTORY_LIMIT = 50;

    function loadHistory() {
      try {
        const saved = JSON.parse(window.localStorage.getItem(HISTORY_KEY) || "[]");
        if (!Array.isArray(saved)) {
          return [];
        }
        return saved
          .filter(function (entry) {
            return entry && typeof entry.expression === "string" && typeof entry.result === "string";
          })
          .slice(0, HISTORY_LIMIT);
      } catch (error) {
        return [];
      }
    }

    function saveHistory(items) {
      try {
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
      } catch (error) {
        // Storage is unavailable (private mode, blocked). History stays for this page visit only.
      }
    }

    let history = loadHistory();

    function renderHistory() {
      historyList.textContent = "";

      if (history.length === 0) {
        const empty = document.createElement("li");
        empty.className = "history-empty";
        empty.textContent = "No calculations yet";
        historyList.appendChild(empty);
        historyClearButton.disabled = true;
        return;
      }

      historyClearButton.disabled = false;
      history.forEach(function (entry) {
        const item = document.createElement("li");
        item.className = "history-item";

        const expression = document.createElement("span");
        expression.className = "history-expression";
        expression.textContent = entry.expression + " =";

        const result = document.createElement("span");
        result.className = "history-result";
        result.textContent = entry.result;

        item.appendChild(expression);
        item.appendChild(result);
        historyList.appendChild(item);
      });
    }

    function addToHistory(entry) {
      history.unshift(entry);
      history = history.slice(0, HISTORY_LIMIT);
      saveHistory(history);
      renderHistory();
    }

    historyClearButton.addEventListener("click", function () {
      history = [];
      saveHistory(history);
      renderHistory();
    });

    historyToggleButton.addEventListener("click", function () {
      const open = historyPanel.hidden;
      historyPanel.hidden = !open;
      historyToggleButton.setAttribute("aria-expanded", String(open));
    });

    function render() {
      const view = calc.view();
      expressionEl.textContent = view.expression;
      expressionEl.scrollLeft = expressionEl.scrollWidth;

      resultEl.textContent = view.display;

      const length = view.display.length;
      let size = "lg";
      if (view.isError) {
        size = "error";
      } else if (length > 14) {
        size = "xs";
      } else if (length > 10) {
        size = "sm";
      } else if (length > 7) {
        size = "md";
      }
      resultEl.setAttribute("data-size", size);
    }

    function handleKey(key) {
      if (!calc.press(key)) {
        return;
      }
      const completed = calc.takeCompleted();
      if (completed) {
        addToHistory(completed);
      }
      render();
    }

    // Briefly highlight the on-screen button that matches a key press.
    function flashButton(key) {
      const button = buttons.find(function (btn) {
        return btn.getAttribute("data-key") === key;
      });
      if (!button) {
        return;
      }
      button.classList.add("is-pressed");
      window.setTimeout(function () {
        button.classList.remove("is-pressed");
      }, 120);
    }

    // Mouse / touch / Enter-on-focused-button clicks.
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        handleKey(button.getAttribute("data-key"));
      });
    });

    // Physical keyboard.
    document.addEventListener("keydown", function (event) {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      let key = null;
      if (/^[0-9]$/.test(event.key)) {
        key = event.key;
      } else if (Object.prototype.hasOwnProperty.call(KEY_MAP, event.key)) {
        key = KEY_MAP[event.key];
      }

      if (key === null) {
        return;
      }

      event.preventDefault(); // Stops Enter from re-clicking a focused button, "/" opening quick find, etc.
      flashButton(key);
      handleKey(key);
    });

    render();
    renderHistory();
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", initCalculator);
  }

  // Export for Node.js testing.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      evaluate: evaluate,
      formatNumber: formatNumber,
      createCalculator: createCalculator,
      CalcError: CalcError,
    };
  }
})();
