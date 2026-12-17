 // Constructor Function
// function CreatePencil(name, price, color, company) {
//     this.name = name;
//     this.price = price;
//     this.color = color;
//     this.company = company;

//     this.write = function(text) {
//         let h1 = document.createElement("h1");
//         h1.textContent = text;
//         h1.style.color = color;
//         document.body.append(h1);
//     };
// }

// let pencil1 = new CreatePencil("Nataraj", 10, "black", "nataraj");
// let pencil2 = new CreatePencil("Doms", 10, "red", "doms");


// Prototype
// By using protoype we don't  need to set object each time
// function CreatePencil(name, price, color, company) {
//     this.name = name;
//     this.price = price;
//     this.color = color;
//     this.company = company;
// }

// CreatePencil.prototype.write = function (text) {
//     let h1 = document.createElement("h1");
//     h1.textContent = text;
//     h1.style.color = this.color;
//     console.log(h1);
//     document.body.append(h1);
// };

// let pencil1 = new CreatePencil("Nataraj", 10, "black", "nataraj");
// let pencil2 = new CreatePencil("Doms", 10, "red", "doms");


// classes

class CreatePencil {
    constructor(name, company, price, color) {
        this.name = name;
        this.company = company;
        this.price = price;
        this.color = color;
    }

    erase() {
        document.body.querySelectorAll("h1").forEach((elem) => {
            if (elem.style.color === this.color) {
                elem.remove();
            }
        });
    }

    write(text) {
        let h1 = document.createElement("h1");
        h1.textContent = text;
        h1.style.color = this.color;
        document.body.appendChild(h1);
    }
}

let p1 = new CreatePencil("nataraj", "nataraj", 10, "black");
let p2 = new CreatePencil("apsara", "apsara", 15, "blue");

