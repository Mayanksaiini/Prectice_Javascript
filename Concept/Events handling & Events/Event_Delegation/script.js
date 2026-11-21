// what is event delegation Event Delegation in JavaScript is a technique where we attach a single event listener to a parent element instead of adding separate event listeners to every child element.

//Without ED
let buttons = document.querySelectorAll("button");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    console.log(btn.textContent + " clicked");
  });
});

//With ED
let parent = document.querySelector("#parent");

parent.addEventListener("click", function (event) {
  if (event.target.tagName === "BUTTON") {
    console.log(event.target.textContent + " clicked");
  }
});
