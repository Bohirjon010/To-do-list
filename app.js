const input = document.querySelector(".input");
const btn = document.querySelector(".btn");
const list = document.querySelector("ul");
const desc = document.querySelector("p");

let id = 1;

btn.addEventListener("click", () => {
  if (input.value.trim() === "") {
    alert("So'z yo'q!");
    return;
  }
  list.innerHTML += `<li id="id-${id}">
       ${input.value}
        <button class="edit">edit</button>
        <button onclick="deleteTask('id-${id}')" class="delete">delete</button>
      </li>`;
  id++;
  desc.textContent = "To do";
});

function deleteTask(id) {
  const li = document.querySelector("#" + id);
  li.remove();
}
