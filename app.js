let inputText = document.getElementById("inputText");
let addBtn = document.getElementById("add");
function add() {
    if(inputText.value == ""){
        addBtn.disabled = true;
    }else{
      let todoList = document.getElementById("todo-list");
      let empty = document.getElementById("empty").style.display="none";
  let listItem = document.createElement("li");
  todoList.appendChild(listItem);
  let todoText = document.createElement("p");
  todoText.textContent=inputText.value;
  listItem.appendChild(todoText);
  let todoButton = document.createElement("div");
  todoButton.setAttribute("class", "todobtns");
  // Delete Btn
  let deleteBtn = document.createElement("button");
  deleteBtn.setAttribute("class", "delete");
  let dIcon = document.createElement("i");
  deleteBtn.setAttribute("onclick", "deleteItem(this)");
  dIcon.setAttribute("class", "fa-solid fa-trash");
  // Update Btn
  let updateBtn = document.createElement("button");
  deleteBtn.appendChild(dIcon);
  updateBtn.setAttribute("class", "edit");
  updateBtn.setAttribute("onclick", "updateItem(this)");
  let UIcon = document.createElement("i");
  UIcon.setAttribute("class", "fa-solid fa-pen-to-square");
  updateBtn.appendChild(UIcon);
  todoButton.appendChild(deleteBtn);
  todoButton.appendChild(updateBtn);
  listItem.appendChild(todoButton);
  inputText.value="";
    }
}
function deleteItem(e) {
    e.parentNode.parentNode.remove()
}
function updateItem(e) {
  let paragraph = e.parentNode.parentNode.firstElementChild;
  let oldText = paragraph.textContent
  let updateTodo = prompt("Enter Update Your Task", oldText);
   paragraph.textContent = updateTodo;
}
function deleteAll(){
 let todoList = document.getElementById("todo-list");
 todoList.remove();   
}