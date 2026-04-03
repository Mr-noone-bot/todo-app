function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleComplete(this)">${task}</span>
    <span class="delete" onclick="deleteTask(this)">❌</span>
  `;

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function deleteTask(element) {
  element.parentElement.remove();
}

function toggleComplete(element) {
  element.style.textDecoration =
    element.style.textDecoration === "line-through"
      ? "none"
      : "line-through";
}