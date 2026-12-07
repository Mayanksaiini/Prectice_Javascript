let input = document.querySelector("#username");
let save = document.querySelector("#save");
let get = document.querySelector("#get");
let del = document.querySelector("#delete");
let result = document.querySelector("#result");

// Save data
save.addEventListener("click", function () {
    localStorage.setItem("username", input.value);
    alert("Data Saved!");
});

// Get data
get.addEventListener("click", function () {
    let data = localStorage.getItem("username");
    result.textContent = data || "No data found";
});

// Delete data
del.addEventListener("click", function () {
    localStorage.removeItem("username");
    result.textContent = "Data Deleted!";
});