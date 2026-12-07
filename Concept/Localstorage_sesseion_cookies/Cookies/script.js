
let input = document.querySelector("#username");

let save = document.querySelector("#save");
let get = document.querySelector("#get");
let del = document.querySelector("#delete");

let result = document.querySelector("#result");

// 1. Save cookie
save.addEventListener("click", function () {

    document.cookie = `username=${encodeURIComponent(input.value)}; max-age=86400; path=/`;

    alert("Cookie Saved!");
});

// 2. Get cookie
get.addEventListener("click", function () {

    let cookies = document.cookie.split("; ");

    let data = null;

    for (let cookie of cookies) {

        let [key, value] = cookie.split("=");

        if (key === "username") {
            data = decodeURIComponent(value);
        }
    }

    result.textContent = data || "No Cookie Found";

});

// 3. Delete cookie
del.addEventListener("click", function () {

    document.cookie = "username=; max-age=0; path=/";

    result.textContent = "Cookie Deleted!";

});
