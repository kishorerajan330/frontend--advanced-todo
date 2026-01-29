const inputbox = document.getElementById("inputbox");
const button = document.getElementById("btn");
const tasks = document.getElementById("tasks");
const allbtn = document.getElementById("all");
const completedbtn = document.getElementById("completed");
const incompletebtn = document.getElementById("incomplete");
const taskcount = document.querySelector(".taskcount");
const cleartask = document.getElementById("cleartask");

let currentfilter = "all";

let taskArr = JSON.parse(localStorage.getItem("tasks")) || [];

function updatecount() {
  const countvalue = taskArr.filter((t) => !t.completed).length;
  taskcount.textContent = ` ${countvalue} count left `;
}

function rendertask() {
  let filteredtask = taskArr;
  if (currentfilter === "completed") {
    filteredtask = taskArr.filter((t) => t.completed);
  }
  if (currentfilter === "incomplete") {
    filteredtask = taskArr.filter((t) => !t.completed);
  }

  tasks.innerHTML = "";
  filteredtask.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) {
      li.style.textDecoration = "line-through";
      li.style.color = "gray";
    }
    const completedbtn = document.createElement("button");
    completedbtn.textContent = "✔";

    completedbtn.addEventListener("click", () => {
      task.completed = !task.completed;
      savetasks();
      rendertask();
    });

    const deltask = document.createElement("button");
    deltask.textContent = "🗑";

    deltask.addEventListener("click", () => {
      taskArr.splice(index, 1);
      savetasks();
      rendertask();
    });
    li.appendChild(completedbtn);
    li.appendChild(deltask);
    tasks.appendChild(li);
  });

  updatecount();
}

button.addEventListener("click", () => {
  const value = inputbox.value.trim();
  if (value === "") {
    return;
  } else {
    taskArr.push({
      text: value,
      completed: false,
    });
    savetasks();
    rendertask();
    inputbox.value = "";
  }
});

function savetasks() {
  localStorage.setItem("tasks", JSON.stringify(taskArr));
}

function setactive(btn) {
  allbtn.classList.remove("active");
  incompletebtn.classList.remove("active");
  completedbtn.classList.remove("active");
  btn.classList.add("active");
}

allbtn.addEventListener("click", () => {
  currentfilter = "all";
  savetasks();
  setactive(allbtn);
  rendertask();
});

completedbtn.addEventListener("click", () => {
  currentfilter = "completed";
  savetasks();
  setactive(completedbtn);
  rendertask();
});

incompletebtn.addEventListener("click", () => {
  currentfilter = "incomplete";
  savetasks();
  setactive(incompletebtn);
  rendertask();
});

cleartask.addEventListener("click", () => {
  taskArr = taskArr.filter((task) => !task.completed);
  savetasks();
  rendertask();
});

setactive(allbtn);
rendertask();
