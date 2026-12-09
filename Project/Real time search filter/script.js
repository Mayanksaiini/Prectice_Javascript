
const users = [
  {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
    bio: "silent chaos in a loud world 🌑🖤 | not for everyone",
  },
  {
    name: "kiara sharma",
    pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=736",
    bio: "lost in my own little universe 🦋✨ | rare energy",
  },
  {
    name: "ananya singh",
    pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=736",
    bio: "pretty mind, wild soul 🌙🖤 | peacefully unavailable",
  },
  {
    name: "siya malhotra",
    pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=736",
    bio: "a little mystery, a lot of dreams 🥀🤍 | stay curious",
  },
  {
    name: "myra kapoor",
    pic: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=736",
    bio: "romanticizing my own existence 🎀✨ | one of a kind",
  },
  {
    name: "avani verma",
    pic: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=736",
    bio: "soft heart, savage thoughts 🦢🖤 | no explanations",
  },
];


// Function to display users

function showUsers(arr) {

  let cards = document.querySelector(".cards");

  // Clear previous cards
  cards.innerHTML = ""; // initially search karne se pehle container empty ho jayega

  // Check if no users found
  if (arr.length === 0) {
    let message = document.createElement("h3");  // this part isn't available in  html
    message.classList.add("no-user"); // 
    message.textContent = "No User Found 😕"; // screen per kya show 

    cards.appendChild(message);
    return;
  }

  arr.forEach(function (user) {

    // Create card
    let card = document.createElement("div"); // this part isn't available in  html
    card.classList.add("card");

    // Create image
    let img = document.createElement("img"); // this part isn't available in  html
    img.src = user.pic;
    img.classList.add("bg-img");
    img.alt = user.name;

    // Image fallback
    img.onerror = function () {
      this.src = "https://placehold.co/400x600?text=No+Image";
    };

    // Create blurred layer
    let blurredLayer = document.createElement("div");

    blurredLayer.style.backgroundImage = `url(${user.pic})`;
    blurredLayer.classList.add("blurred-layer");

    // Create content
    let content = document.createElement("div");
    content.classList.add("content");

    // Create heading
    let heading = document.createElement("h3");
    heading.textContent = user.name;

    // Create paragraph
    let para = document.createElement("p");
    para.textContent = user.bio;

    // Append elements
    content.appendChild(heading);
    content.appendChild(para);

    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    cards.appendChild(card);

  });
}


// Initial display

showUsers(users);


// Search functionality

let input = document.querySelector("#search");

input.addEventListener("input", function () {

  let searchValue = input.value.trim().toLowerCase();

  let searchedUsers = users.filter(function (user) {

    return (
      user.name.toLowerCase().includes(searchValue) ||
      user.bio.toLowerCase().includes(searchValue)
    );

  });

  showUsers(searchedUsers);

});
