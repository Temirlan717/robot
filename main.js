let but1 = document.getElementById("but1");

but1.addEventListener("click", () => {
  let name = localStorage.getItem("name");

  if (name) {
    alert("Привет, " + name + "!");
  } else {
    if (!document.getElementById("but2")) {
      let but2 = document.createElement("button");
      but2.id = "but2";
      but2.className = "btn btn-warning btn-lg";
      but2.innerText = "Перейти на регистрацию";
      document.body.appendChild(but2);

      but2.addEventListener("click", () => {
        window.location.href = "registration.html";
      });
    }
  }
});