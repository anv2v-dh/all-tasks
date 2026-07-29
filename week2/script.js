// script.js
// my todo list logic

document.addEventListener("DOMContentLoaded", function () {
  renderSummary();
  renderTaskList();
  setupSidebarButtons();
  setupModalEvents();
  setupFormSubmission();
});

// just storing tasks in an array for now, no backend yet
var taskList = [
  {
    id: 1,
    title: "Finish CSS homework",
    deadline: "2026-08-01",
    description: "Need to redo the flexbox layout part, still messy",
    status: 0,
  },
  {
    id: 2,
    title: "Study for JS quiz",
    deadline: "2026-08-05",
    description: "Go over array methods, especially map/filter/reduce",
    status: 0,
  },
  {
    id: 3,
    title: "Push project to github",
    deadline: "2026-07-30",
    description: "Commit the todo app and write a proper readme",
    status: 1,
  },
  {
    id: 4,
    title: "Old task from last week",
    deadline: "2026-07-20",
    description: "not needed anymore",
    status: 2,
  },
];

// keeps track of what id the next new task should get
let nextId = 5;

function getStatusInfo(status) {
  // 0 = in progress, 1 = completed, 2 = deleted
  if (status === 0) {
    return {
      statusClass: "status-inprogress",
      badgeClass: "badge-inprogress",
      badgeText: "In Progress",
    };
  } else if (status === 1) {
    return {
      statusClass: "status-completed",
      badgeClass: "badge-completed",
      badgeText: "Completed",
    };
  } else if (status === 2) {
    return {
      statusClass: "status-deleted",
      badgeClass: "badge-deleted",
      badgeText: "Deleted",
    };
  }
  return { statusClass: "", badgeClass: "", badgeText: "" };
}

function renderSummary() {
  let inprogress = 0;
  let completed = 0;
  let deleted = 0;

  for (let i = 0; i < taskList.length; i++) {
    if (taskList[i].status === 0) inprogress++;
    if (taskList[i].status === 1) completed++;
    if (taskList[i].status === 2) deleted++;
  }

  document.getElementById("inprogress-count").textContent = inprogress;
  document.getElementById("completed-count").textContent = completed;
  document.getElementById("deleted-count").textContent = deleted;
}

function buildTaskButtons(task) {
  // in progress tasks get a complete + delete button
  if (task.status === 0) {
    return (
      '<button class="btn btn-primary" onclick="markComplete(' +
      task.id +
      ')">Mark As Completed</button>' +
      '<button class="btn btn-secondary" onclick="deleteTask(' +
      task.id +
      ')">Delete</button>'
    );
  }
  // completed tasks can still be deleted
  if (task.status === 1) {
    return (
      '<button class="btn btn-secondary" onclick="deleteTask(' +
      task.id +
      ')">Delete</button>'
    );
  }
  // deleted tasks dont get any buttons
  return "";
}

function renderTaskList(filterValue) {
  if (filterValue === undefined) {
    filterValue = -1;
  }

  const taskListEl = document.getElementById("task-list");
  taskListEl.innerHTML = ""; // clear it out first

  const filtered = taskList.filter(function (task) {
    return filterValue === -1 || task.status === filterValue;
  });

  filtered.forEach(function (task) {
    const info = getStatusInfo(task.status);
    const li = document.createElement("li");

    li.innerHTML = `
      <article class="task-card ${info.statusClass}">
        <header>
          <h3 class="task-title">${task.title}</h3>
        </header>
        <span class="text-muted text-sm">${task.deadline}</span>
        <div>
          <span class="status-badge ${info.badgeClass}">${info.badgeText}</span>
        </div>
        <p>${task.description}</p>
        <footer class="text-right">
          ${buildTaskButtons(task)}
        </footer>
      </article>
    `;

    taskListEl.appendChild(li);
  });
}

// these need to be global since the buttons use inline onclick
function markComplete(id) {
  const task = taskList.find((t) => t.id === id);
  task.status = 1;
  renderSummary();
  renderTaskList();
}

function deleteTask(id) {
  const task = taskList.find((t) => t.id === id);
  task.status = 2;
  renderSummary();
  renderTaskList();
}

function setupSidebarButtons() {
  const buttons = document.querySelectorAll(".sidebar-menu button");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = parseInt(btn.dataset.filter);
      renderTaskList(filter);

      // update which sidebar item looks selected
      const selected = document.querySelector(".sidebar-menu .selected");
      selected.classList.remove("selected");
      btn.parentElement.classList.add("selected");
    });
  });
}

function setupModalEvents() {
  const overlay = document.getElementById("add-task-overlay");
  const modal = document.getElementById("add-task-modal");
  const addBtn = document.getElementById("add-task-btn");
  const closeBtn = document.getElementById("close-modal-btn");
  const cancelBtn = document.getElementById("cancel-add-task-btn");

  addBtn.addEventListener("click", toggleModal);
  closeBtn.addEventListener("click", toggleModal);
  cancelBtn.addEventListener("click", toggleModal);
}

function toggleModal() {
  document.getElementById("add-task-modal").classList.toggle("hidden");
  document.getElementById("add-task-overlay").classList.toggle("hidden");
}

function setupFormSubmission() {
  const form = document.getElementById("add-task-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const newTask = {
      id: nextId,
      title: data.title,
      deadline: data.deadline,
      description: data.description,
      status: 0,
    };

    nextId = nextId + 1;
    taskList.push(newTask);

    form.reset();
    renderTaskList();
    renderSummary();
    toggleModal();
  });
}
