let tasks = ["Eat", "Sleep", "Repeat"];

while (true) {
  let choice = prompt(
    `==========TODO APP==========\n\nTYPE...\n'List' - to show all todos\n'Add' - to add a task\n'Delete' - to delete a task\n'Quit' - to exit the app\n\n============================`
  );

  if (choice === null) {
    alert("You quit!");
    break;
  }

  choice = choice.trim().toLowerCase();

  if (choice === "quit") {
    alert("You quit!");
    break;
  } else if (choice === "list") {
    if (tasks.length === 0) {
      alert("Your todo list is empty!");
    } else {
      let list = tasks.map((task, i) => `${i + 1}. ${task}`).join("\n");
      alert(`<-----Tasks----->\n${list}`);
    }
  } else if (choice === "add") {
    let addTask = prompt("Enter New Task:");
    if (addTask && addTask.trim() !== "") {
      tasks.push(addTask.trim());
      alert("Task added successfully!");
    } else {
      alert("Task cannot be empty.");
    }
  } else if (choice === "delete") {
    let delTask = prompt("Enter the task you want to delete:");
    if (delTask) {
      let index = tasks.findIndex(
        (task) => task.toLowerCase() === delTask.trim().toLowerCase()
      );
      if (index !== -1) {
        tasks.splice(index, 1);
        alert("Task deleted successfully!");
      } else {
        alert("Task not found!");
      }
    }
  } else {
    alert("Invalid Input");
  }
}
