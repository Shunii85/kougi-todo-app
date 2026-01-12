const allDeleteButton = document.getElementById("t-delete-all");

allDeleteButton.addEventListener("click", handleAllDelete);

function handleAllDelete() {
  // childNodesリストをシャローコピー
  const list = Array.from(todoContainer.childNodes);

  list.forEach((n) => {
    n.remove();
  });
}

// function handleAllDelete2() {
//   const list = todoContainer.querySelectorAll("li");

//   list.forEach((n) => {
//     n.remove();
//   });
// }
