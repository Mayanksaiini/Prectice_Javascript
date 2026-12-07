
let input = document.querySelector("#username");

let save = document.querySelector("#save");
let get = document.querySelector("#get");
let del = document.querySelector("#delete");
let clear = document.querySelector("#clear");

let result = document.querySelector("#result");

// 1. Save data
save.addEventListener("click", function () {
    sessionStorage.setItem("username", input.value);

    alert("Data Saved!");
});

// 2. Get data
get.addEventListener("click", function () {
    let data = sessionStorage.getItem("username");

    result.textContent = data || "No Data Found";
});

// 3. Delete specific data
del.addEventListener("click", function () {
    sessionStorage.removeItem("username");

    result.textContent = "Data Deleted!";
});

// 4. Clear all data
clear.addEventListener("click", function () {
    sessionStorage.clear();

    result.textContent = "All Data Cleared!";
});
