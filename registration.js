let input1 = document.getElementById("input1");
let but1 = document.getElementById("but1");

but1.addEventListener("click", () => {
  if (input1.value == "") {
    alert("Введите имя!");
  } else {
    localStorage.setItem("name", input1.value);
    alert("Имя сохранено!");

    if (!document.getElementById("but2")) {
      let but2 = document.createElement("button");
      but2.id = "but2";
      but2.className = "btn btn-warning btn-lg";
      but2.innerText = "Перейти на робота";
      document.body.appendChild(but2);

      but2.addEventListener("click", () => {
        window.location.href = "robot.html";
      });
    }
  }
});

function getUsername(){
  let user = localStorage.getItem("username");
  if (user){
    letdiv = document.createElement("div");
    div.className = 'd-grid gap-2';
    let form = document.createElement('form');
    form.setAttribute('action', 'robot.html');
    let button = document.createElement("button");
    button.setAttribute('style', 'width:100%; background-color:red')
    button.className = 'btn btn-secondary';
    button.textContent = 'Нажми чтобы перейти к роботу';
    form.appendChild(button);
    div.appendChild(form);
    document.body.appendChild(div);
  }
}