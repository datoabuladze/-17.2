function createTag() {
  let input = document.querySelector(".container .bottom input");
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && input.value) {
      let add = document.querySelector(".container .top");
      let newel = `
    
        <li>${input.value}<span>X</span></li>
      `;
      add.innerHTML += newel;
      input.value = "";
    }
  });
  let add = document.querySelector(".container .top");
  add.addEventListener("click", (e) => {
    if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
    }
  });
}

createTag();
