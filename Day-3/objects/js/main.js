// let cercle = {
//    radius: 1,
//    location: {
//       x: 1,
//       y: 1,
//    },
//    isVisible: true,
//    draw: function () {
//       console.log("Draw a cercle");
//    },
// }
// cercle.draw();

// factory function=========
// function createCircle(radius) {
//    return {
//       radius,
//       draw() {
//          console.log("Draw a circle");
//       },
//    };
// }
// let circle1 = createCircle(1);
// console.log(circle1);
// let circle2 = createCircle(10);
// console.log(circle2);

// constrauctor function ============
// function Circle(radius){
//    this.radius = radius,
//       this.draw = function(){
//       console.log("Draw a constructor function");
//    }
// }
// let cir = new Circle(12);
// console.log(cir);

// dynamic nature of objects ==========
// const circle = {
//    radius:1,
// }
// circle.color = "red";
// delete circle.color;
// console.log(circle);

// Cloning of object =======
// const circle = {
//    radius: 1,
//    draw() {
//       console.log("Draw the cloning of object");
//    }
// }
// const another = {};
// for (let key in circle)
//    another[key] = circle[key]
// const another = Object.assign({}, circle)
// const another = {...circle}
// console.log(another);

// string ========
// let str = "my name is Nazmul";
// console.log(str.split());

// ========= Exercise-1 =============
const address = {
   street: "demo street",
   city: "demo City",
   zip: "1200",
};
function showAddress(address) {
   for (let key in address) {
      console.log(key, address[key]);
   }
}
showAddress(address);

// ========= Exercise-2 ==========
// Factory function
function addressShow(address) {
   return {
      address,
   };
}
const fData = addressShow(address);
console.log(fData.address);

function createAddress(street, city, zipcode) {
   return {
      street,
      city,
      zipcode,
   };
}
const createData = createAddress("a", "b", "1200");
console.log(createData);

// Constructor function
function Show(address) {
   this.address = address;
}
let cData = new Show(address);
console.log(cData.address);

function AddCreate(street, city, zipCode) {
   (this.street = street), (this.city = city), (this.zipcode = zipCode);
}
const showdata = new AddCreate("aa", "bb", "19000");
console.log(showdata);

// ========= Exercise-3 ==========
let address1 = new Addr("a", "b", "c");
let address2 = new Addr("a", "b", "c");

function Addr(a, b, c) {
   (this.a = a), (this.b = b), (this.c = c);
}

function areEqual(address1, address2) {
   return (
      address1.a === address2.a &&
      address1.b === address2.b &&
      address1.c === address2.c
   );
}
console.log(areEqual(address1, address2));

function areSame(address1, address2) {
   return address1 === address2;
}
console.log(areSame(address1, address2));

// ========= Exercise-4 ==========

const blogPost = {
   title: "aa",
   body: "bb",
   author: "cc",
   view: 22,
   comment: [
      {
         author: "ee",
         body: "ff",
      },
      {
         author: "gg",
         body: "hh",
      },
   ],
   isLive: true,
};
console.log(blogPost);

function CreateBlogPost(title, body, author) {
   (this.title = title),
      (this.body = body),
      (this.author = author),
      (this.view = 0),
      (this.comment = []),
      (this.isLive = false);
}

const create = new CreateBlogPost('blogPost', 'body text', 'Nazmul Hossen');
console.log(create);

// ========= Exercise-5 ==========

let priceRange = [
   {label:'$', tooltip: 'Inexpensive', minPerPerson: 0, maxPerPerson:10},
   {label:'$', tooltip: 'Inexpensive', minPerPerson: 11, maxPerPerson:20},
   {label:'$', tooltip: 'Inexpensive', minPerPerson: 21, maxPerPerson:30},
]