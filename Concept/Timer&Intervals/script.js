
let count = 0;
let second = 5;

let progress = document.querySelector(".progress");
let percent = document.querySelector(".percent");
let btn = document.querySelector("button");

let intv = setInterval(function () {

    if (count < 100) {
        count++;

        progress.style.width = `${count}%`;
        percent.textContent = `${count}%`;

    } else {
        btn.textContent = "Downloaded";
        clearInterval(intv);
    }

}, (second * 1000) / 100);
