let nm = document.querySelector("#name");
let form = document.querySelector("form");

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  // if (nm.value.trim().length <= 2) {
  //   document.querySelector("#hide").style.display = "initial";
  // } else {
  //   document.querySelector("#hide").style.display = "none";
  // }

  // Email
  const email = /^[\w.+-]+@[\w-]+\.[\w.-]+$/;

  // Indian mobile number (optional +91 / 0 prefix)
  const phone = /^(?:\+91[-\s]?|0)?[6-9]\d{9}$/;

  // URL (http/https)
  const url = /^https?:\/\/[\w.-]+(?:\.[\w.-]+)+(?:[/?#]\S*)?$/;

  // Date (DD/MM/YYYY)
  const date = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

  // Strong password (8+ chars, upper, lower, digit, special)
  const password = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;

  // Testing a string
  console.log(email.test("test@example.com")); // true
  console.log(phone.test("+91 9876543210")); // true
  console.log(date.test("26/11/2026")); // true

  // Extracting all numbers
  console.log("Order 123 and 456".match(/\d+/g)); // ["123", "456"]

  // Capture groups
  const m = "2026-11-26".match(/(\d{4})-(\d{2})-(\d{2})/);
  console.log(m[1], m[2], m[3]); // 2026 11 26

  // Named groups
  const { groups } = "John Smith".match(/(?<first>\w+)\s(?<last>\w+)/);
  console.log(groups.first, groups.last); // John Smith

  // Replace
  console.log("a  b   c".replace(/\s+/g, " ")); // "a b c"
});
