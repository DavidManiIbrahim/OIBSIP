(function () {
  'use strict';

  var STORAGE_KEY = 'todoApp.tasks';
  var MAX_LENGTH = 200;

  var addForm = document.getElementById('add-form');
  var taskInput = document.getElementById('task-input');
  var addWarning = document.getElementById('add-warning');
  var board = document.querySelector('.board');
  var pendingList = document.getElementById('pending-list');
  var completedList = document.getElementById('completed-list');
  var pendingCount = document.getElementById('pending-count');
  var completedCount = document.getElementById('completed-count');
  var pendingEmpty = document.getElementById('pending-empty');
  var completedEmpty = document.getElementById('completed-empty');

  var tasks = loadTasks();
  var editingId = null;

  function isValidTask(task) {
    return task !== null &&
      typeof task === 'object' &&
      typeof task.id === 'string' &&
      typeof task.text === 'string' &&
      typeof task.completed === 'boolean' &&
      typeof task.createdAt === 'string';
  }

  function loadTasks() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(isValidTask).map(function (task) {
        return {
          id: task.id,
          text: task.text,
          completed: task.completed,
          createdAt: task.createdAt,
          completedAt: typeof task.completedAt === 'string' ? task.completedAt : null
        };
      });
    } catch (error) {
      console.warn('Could not read saved tasks:', error);
      return [];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.warn('Could not save tasks:', error);
    }
  }

  function generateId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function formatDate(isoString) {
    var date = new Date(isoString);
    if (isNaN(date.getTime())) {
      return 'unknown time';
    }
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function showWarning(element, message) {
    element.textContent = message;
    element.hidden = false;
  }

  function clearWarning(element) {
    element.textContent = '';
    element.hidden = true;
  }

  function findTask(id) {
    return tasks.find(function (task) {
      return task.id === id;
    });
  }

  function createButton(label, className, action) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn ' + className;
    button.dataset.action = action;
    button.textContent = label;
    return button;
  }

  // Task text is always set with textContent, so user input is never parsed as HTML.
  function buildTaskItem(task) {
    var item = document.createElement('li');
    item.className = 'task-item' + (task.completed ? ' is-completed' : '');
    item.dataset.id = task.id;

    if (task.id === editingId) {
      item.classList.add('is-editing');
      item.appendChild(buildEditForm(task));
      return item;
    }

    var row = document.createElement('div');
    row.className = 'task-row';

    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-check';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', (task.completed ? 'Mark as pending: ' : 'Mark as done: ') + task.text);

    var text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;

    row.append(checkbox, text);

    var meta = document.createElement('div');
    meta.className = 'task-meta';
    var metaText = 'Added ' + formatDate(task.createdAt);
    if (task.completed && task.completedAt) {
      metaText += ', completed ' + formatDate(task.completedAt);
    }
    meta.textContent = metaText;

    var actions = document.createElement('div');
    actions.className = 'task-actions';
    if (task.completed) {
      actions.appendChild(createButton('Undo', 'btn-accent', 'toggle'));
    } else {
      actions.appendChild(createButton('Complete', 'btn-done', 'toggle'));
    }
    actions.appendChild(createButton('Edit', 'btn-neutral', 'edit'));
    actions.appendChild(createButton('Delete', 'btn-danger', 'delete'));

    item.append(row, meta, actions);
    return item;
  }

  function buildEditForm(task) {
    var wrapper = document.createElement('div');
    wrapper.className = 'edit-form';

    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'edit-input';
    input.value = task.text;
    input.maxLength = MAX_LENGTH;
    input.setAttribute('aria-label', 'Edit task');

    var warning = document.createElement('p');
    warning.className = 'warning edit-warning';
    warning.setAttribute('role', 'alert');
    warning.hidden = true;

    var actions = document.createElement('div');
    actions.className = 'task-actions';
    actions.append(
      createButton('Save', 'btn-accent', 'save'),
      createButton('Cancel', 'btn-neutral', 'cancel')
    );

    wrapper.append(input, warning, actions);
    return wrapper;
  }

  function renderList(listElement, items) {
    listElement.textContent = '';
    var fragment = document.createDocumentFragment();
    items.forEach(function (task) {
      fragment.appendChild(buildTaskItem(task));
    });
    listElement.appendChild(fragment);
  }

  function renderAll() {
    var pending = tasks.filter(function (task) {
      return !task.completed;
    });
    var completed = tasks.filter(function (task) {
      return task.completed;
    });

    renderList(pendingList, pending);
    renderList(completedList, completed);

    pendingCount.textContent = String(pending.length);
    completedCount.textContent = String(completed.length);
    pendingEmpty.hidden = pending.length > 0;
    completedEmpty.hidden = completed.length > 0;
  }

  function saveAndRender() {
    saveTasks();
    renderAll();
  }

  function addTask(event) {
    event.preventDefault();

    var text = taskInput.value.trim();
    if (text === '') {
      showWarning(addWarning, 'Enter some text before adding a task.');
      taskInput.focus();
      return;
    }

    clearWarning(addWarning);
    tasks.push({
      id: generateId(),
      text: text.slice(0, MAX_LENGTH),
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null
    });

    taskInput.value = '';
    taskInput.focus();
    saveAndRender();
  }

  function toggleTask(id) {
    var task = findTask(id);
    if (!task) {
      return;
    }
    task.completed = !task.completed;
    task.completedAt = task.completed ? new Date().toISOString() : null;
    saveAndRender();
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (task) {
      return task.id !== id;
    });
    if (editingId === id) {
      editingId = null;
    }
    saveAndRender();
  }

  function startEditing(id) {
    editingId = id;
    renderAll();
    var editInput = board.querySelector('.task-item[data-id="' + id + '"] .edit-input');
    if (editInput) {
      editInput.focus();
      editInput.select();
    }
  }

  function cancelEditing() {
    editingId = null;
    renderAll();
  }

  function saveEditing(item) {
    var task = findTask(item.dataset.id);
    var editInput = item.querySelector('.edit-input');
    var warning = item.querySelector('.edit-warning');
    if (!task || !editInput) {
      return;
    }

    var newText = editInput.value.trim();
    if (newText === '') {
      showWarning(warning, "Task can't be empty.");
      editInput.focus();
      return;
    }

    task.text = newText.slice(0, MAX_LENGTH);
    editingId = null;
    saveAndRender();
  }

  addForm.addEventListener('submit', addTask);

  taskInput.addEventListener('input', function () {
    clearWarning(addWarning);
  });

  // Task buttons are handled by one listener on the board, so new items need no extra wiring.
  board.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-action]');
    if (button && board.contains(button)) {
      var item = button.closest('.task-item');
      if (!item) {
        return;
      }
      switch (button.dataset.action) {
        case 'toggle':
          toggleTask(item.dataset.id);
          break;
        case 'edit':
          startEditing(item.dataset.id);
          break;
        case 'delete':
          deleteTask(item.dataset.id);
          break;
        case 'save':
          saveEditing(item);
          break;
        case 'cancel':
          cancelEditing();
          break;
      }
      return;
    }

    var text = event.target.closest('.task-text');
    if (text && board.contains(text)) {
      toggleTask(text.closest('.task-item').dataset.id);
    }
  });

  board.addEventListener('change', function (event) {
    if (!event.target.matches('.task-check')) {
      return;
    }
    var item = event.target.closest('.task-item');
    if (item) {
      toggleTask(item.dataset.id);
    }
  });

  board.addEventListener('keydown', function (event) {
    if (!event.target.matches('.edit-input')) {
      return;
    }
    var item = event.target.closest('.task-item');
    if (!item) {
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      saveEditing(item);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelEditing();
    }
  });

  renderAll();
})();
