let div = document.getElementById('zrachok1');
let div1 = document.getElementById('zrachok2');
let but = document.getElementById('but');
let hand1 = document.querySelector('.hand1');
let hand2 = document.querySelector('.hand2');
let talkButton = document.getElementById('talk');
let monitor = document.getElementById('monitor');
let moveLegs = document.getElementById('moveLegs');
let leg1 = document.querySelector('.leg1');
let leg2 = document.querySelector('.leg2');
let dangerButton = document.getElementById('danger');
let back = document.querySelector('.back');

dangerButton.addEventListener("click", function() {
    monitor.classList.add('active');
    monitor.textContent = "МУАХАХА! Я ЗАХВАЧУ МИР!!!";

    back.classList.add('explosion');

    setTimeout(function() {
        back.style.display = "none";
        monitor.textContent = "";
    }, 3000);
});


moveLegs.addEventListener("click", function() {
    if (leg1.classList.contains('active') && leg2.classList.contains('active')) {
        leg1.classList.remove('active');
        leg2.classList.remove('active');
    } else {
        leg1.classList.add('active');
        leg2.classList.add('active');
    }
});



function CheckDiv2() {
    if (div.classList.contains('zrachok1') && div1.classList.contains('zrachok2')) {
        div.classList.remove('zrachok1');
        div.classList.add('zrachok3');
        div1.classList.remove("zrachok2");
        div1.classList.add('zrachok4');
    } else if (div.classList.contains('zrachok3') && div1.classList.contains('zrachok4')) {
        div.classList.remove('zrachok3');
        div1.classList.remove("zrachok4");
        div1.classList.add('zrachok2');
        div.classList.add('zrachok1');
    }
    toggleHands();
}

function toggleHands() {
    if (hand1.classList.contains('active') && hand2.classList.contains('active')) {
        hand1.classList.remove('active');
        hand2.classList.remove('active');
    } else {
        hand1.classList.add('active');
        hand2.classList.add('active');
    }
}

but.addEventListener("click", CheckDiv2);


talkButton.addEventListener("click", function() {
    monitor.classList.add('active');
    monitor.textContent = "Привет! Я активирован. Не в коем случае не нажимай на красную кнопку";

   
    setTimeout(function() {
        monitor.classList.remove('active');
        monitor.textContent = "";
    }, 8000);
});


