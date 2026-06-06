const input = document.querySelector(".input");
const btn = document.querySelector(".btn");
const list = document.querySelector("ul");
const desc = document.querySelector("p");

btn.addEventListener("click", () => {
  if (input.value.trim() === "") {
    alert("So'z yo'q!");
    return;
  }

  list.innerHTML += `<li>${input.value}</li>`;
  desc.textContent = "To do";
});
