let selectedTaskId = null;

// Load tasks
async function loadTasks() {
  const res = await fetch("/api/tasks");
  const tasks = await res.json();

  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = "<p style='text-align:center;'>No tasks found.</p>";
    return;
  }

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task-card";

    div.onclick = () => {
      selectedTaskId = task._id;

      document.querySelectorAll(".task-card").forEach(card => {
        card.classList.remove("selected");
      });

      div.classList.add("selected");

      document.getElementById("taskInput").value = task.title;
    };

    div.innerHTML = `
      <div>
        <h3>${task.title}</h3>
        <p>Status: <b>${task.status}</b></p>
      </div>
    `;

    taskList.appendChild(div);
  });
}

// ADD TASK
async function addTask() {
  const input = document.getElementById("taskInput");
  const title = input.value.trim();

  if (!title) {
    alert("Please enter a task!");
    return;
  }

  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  input.value = "";
  loadTasks();
}

// UPDATE TASK
async function updateSelectedTask() {
  if (!selectedTaskId) {
    alert("Select a task first!");
    return;
  }

  const newTitle = document.getElementById("taskInput").value.trim();

  if (!newTitle) {
    alert("Task cannot be empty!");
    return;
  }

  await fetch("/api/tasks/" + selectedTaskId, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: newTitle,
      status: "Completed"
    })
  });

  selectedTaskId = null;
  document.getElementById("taskInput").value = "";

  loadTasks();
}

// DELETE TASK
async function deleteSelectedTask() {
  if (!selectedTaskId) {
    alert("Select a task first!");
    return;
  }

  await fetch("/api/tasks/" + selectedTaskId, {
    method: "DELETE"
  });

  selectedTaskId = null;
  document.getElementById("taskInput").value = "";

  loadTasks();
}

/* ⭐ VIEW BUTTON FIX (NEW FEATURE) */
function viewTasks() {
  loadTasks();

  const list = document.getElementById("taskList");

  list.style.transform = "scale(1.02)";
  list.style.transition = "0.2s";

  setTimeout(() => {
    list.style.transform = "scale(1)";
  }, 200);

  list.scrollIntoView({ behavior: "smooth" });
}

// Auto load on page start
loadTasks();