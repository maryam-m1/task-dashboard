const API_URL = '/api/tasks';

document.addEventListener('DOMContentLoaded', fetchTasks);
document.getElementById('task-form').addEventListener('submit', createTask);
document.getElementById('btn-refresh').addEventListener('click', fetchTasks);

// Small helper to safely show errors to the user instead of only logging them
function showError(message) {
  const container = document.getElementById('tasks-container');
  const errorBox = document.createElement('li');
  errorBox.className = 'spinner-box';
  errorBox.style.color = '#f87171';
  errorBox.innerText = message;
  container.prepend(errorBox);
  setTimeout(() => errorBox.remove(), 4000);
}

// Escapes user-supplied text before it is inserted via innerHTML (prevents XSS)
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str ?? '';
  return div.innerHTML;
}

// READ: Fetch all tasks
async function fetchTasks() {
  const spinner = document.getElementById('loading-spinner');
  spinner.classList.remove('hidden');

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    const tasks = await res.json();
    renderTasks(tasks);
  } catch (err) {
    console.error('Error fetching tasks:', err);
    showError('Could not load tasks. Please try again.');
  } finally {
    spinner.classList.add('hidden');
  }
}

// CREATE: Submit new task
async function createTask(e) {
  e.preventDefault();

  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();
  const status = document.getElementById('status').value;
  const priority = document.getElementById('priority').value;

  if (!title) return;

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, status, priority })
    });

    if (res.ok) {
      document.getElementById('task-form').reset();
      await fetchTasks();
    } else {
      throw new Error('Failed to create task');
    }
  } catch (err) {
    console.error('Error creating task:', err);
    showError('Could not create task. Please try again.');
  }
}

// UPDATE: Toggle status
async function toggleTaskStatus(id, currentStatus) {
  const nextStatus = currentStatus === 'Pending' ? 'In Progress' : currentStatus === 'In Progress' ? 'Completed' : 'Pending';

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus })
    });

    if (res.ok) {
      await fetchTasks();
    } else {
      throw new Error('Failed to update task');
    }
  } catch (err) {
    console.error('Error updating task:', err);
    showError('Could not update task. Please try again.');
  }
}

// DELETE: Remove task
async function deleteTask(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await fetchTasks();
    } else {
      throw new Error('Failed to delete task');
    }
  } catch (err) {
    console.error('Error deleting task:', err);
    showError('Could not delete task. Please try again.');
  }
}

// Render Tasks to UI using your CSS classes
function renderTasks(tasks) {
  const container = document.getElementById('tasks-container');
  const counter = document.getElementById('task-counter');
  container.innerHTML = '';

  counter.innerText = `${tasks.length} Active Tasks`;

  if (tasks.length === 0) {
    container.innerHTML = '<li class="spinner-box">No tasks found. Add one above!</li>';
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    const isCompleted = task.status === 'Completed' ? 'completed' : '';
    const priority = task.priority || 'Medium';

    // All user-supplied fields are escaped before being inserted into innerHTML
    const safeTitle = escapeHTML(task.title);
    const safeDescription = escapeHTML(task.description);
    const safeStatus = escapeHTML(task.status);
    const safePriority = escapeHTML(priority);

    li.className = `task-item ${isCompleted}`;
    li.innerHTML = `
      <div class="task-info">
        <div>
          <div class="task-title">${safeTitle}</div>
          <div class="task-meta">
            ${task.description ? safeDescription + ' • ' : ''} Status: <strong>${safeStatus}</strong>
          </div>
        </div>
      </div>

      <div class="task-actions">
        <span class="badge-priority priority-${safePriority}">${safePriority}</span>
        <button class="btn-action" title="Toggle Status" onclick="toggleTaskStatus('${task._id}', '${task.status}')">🔄</button>
        <button class="btn-action" title="Delete Task" onclick="deleteTask('${task._id}')">🗑️</button>
      </div>
    `;
    container.appendChild(li);
  });
}