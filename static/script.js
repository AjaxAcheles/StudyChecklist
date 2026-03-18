document.addEventListener('DOMContentLoaded', function() {
  const listSelect = document.getElementById('list-select');
  const taskList = document.getElementById('task-list');
  const listModal = document.getElementById('list-modal');
  const listOptions = document.getElementById('list-options');
  const closeModalBtn = document.getElementById('close-modal');

  let availableLists = [];

  // Fetch available lists and populate dropdown
  fetch('/api/lists')
    .then(response => response.json())
    .then(lists => {
      availableLists = lists;
      lists.forEach(list => {
        const option = document.createElement('option');
        option.value = list;
        option.textContent = list.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
        listSelect.appendChild(option);
      });
      // Show modal on first visit instead of loading first list automatically
      showListModal();
    });

  // Event listener for dropdown change
  listSelect.addEventListener('change', function() {
    if (this.value === '') {
      // Show modal when "Select a study list" is chosen
      showListModal();
    } else {
      loadList(this.value);
    }
  });

  // Modal functionality
  function showListModal() {
    listOptions.innerHTML = '';
    availableLists.forEach(list => {
      const option = document.createElement('div');
      option.className = 'list-option';
      option.textContent = list.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
      option.addEventListener('click', function() {
        listSelect.value = list;
        loadList(list);
        hideListModal();
      });
      listOptions.appendChild(option);
    });
    listModal.style.display = 'flex';
  }

  function hideListModal() {
    listModal.style.display = 'none';
  }

  closeModalBtn.addEventListener('click', hideListModal);

  // Close modal when clicking outside
  listModal.addEventListener('click', function(e) {
    if (e.target === this) {
      hideListModal();
    }
  });

  function loadList(listName) {
    fetch(`/api/list/${listName}`)
      .then(response => response.json())
      .then(data => {
        renderTasks(data.tasks);
      });
  }

  function renderTasks(tasks) {
    taskList.innerHTML = '';
    tasks.forEach(task => {
      const li = document.createElement('li');
      li.className = 'task-item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.id = `task-${task.id}`;
      checkbox.checked = task.completed;
      checkbox.addEventListener('change', function() {
        updateTask(task.id, this.checked);
      });

      const label = document.createElement('label');
      label.htmlFor = `task-${task.id}`;
      label.textContent = task.task;

      li.appendChild(checkbox);
      li.appendChild(label);
      taskList.appendChild(li);
    });
  }

  function updateTask(taskId, completed) {
    const listName = listSelect.value;
    fetch('/api/update', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        list_name: listName,
        task_id: taskId,
        completed: completed
      })
    });
  }
});