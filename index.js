const input = document.querySelector("input");
const submitButton = document.getElementById("t-add");
const deleteSelected = document.getElementById("t-delete-selected");
const todoContainer = document.querySelector("ul");

let deleteStore = [];

// for creating new task
submitButton.addEventListener("click", handleNew);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleNew(e);
});

// for deleting selected task
deleteSelected.addEventListener("click", handleDeleteSelected);

function handleDeleteSelected() {
  deleteStore.forEach((node) => {
    todoContainer.removeChild(node.parentNode);
  });
  deleteStore = [];
}

function handleNew() {
  const value = input.value;
  if (!isValidValue(value)) return;

  const newTask = createTask(value);
  todoContainer.appendChild(newTask);

  input.value = "";
  input.focus();
}

function handleSelect(e) {
  const tg = e.target;
  if (tg.checked) {
    deleteStore.push(tg);
  } else {
    deleteStore = deleteStore.filter((n) => n !== tg);
  }
}

function createTask(value) {
  const task = document.createElement("li");
  const checkbox = document.createElement("input");
  const label = document.createElement("label");
  const deleteButton = document.createElement("button");

  // checkbox init
  const checkboxId = `t-${Date.now()}`;
  checkbox.type = "checkbox";
  checkbox.checked = false;
  checkbox.id = checkboxId;
  checkbox.addEventListener("click", handleSelect);

  // label init
  label.htmlFor = checkboxId;
  label.textContent = value;

  // delete button init
  deleteButton.textContent = "削除";
  deleteButton.addEventListener("click", () => {
    deleteStore = deleteStore.filter((n) => n !== checkbox);
    task.remove();
  });
  deleteButton.style.color = "red";

  task.appendChild(checkbox);
  task.appendChild(label);
  task.appendChild(deleteButton);

  return task;
}

function isValidValue(value) {
  return value.trim().length > 0;
}
