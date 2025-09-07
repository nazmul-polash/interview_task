// var age = 30;
// if (true) {
//    let code = "javascript";
//    const lan = "ECMAScript";
//    console.log(code);
//    console.log(lan);
// }
// console.log(age); // every here work.global
// console.log(lan); //outside of block not working
// console.log(code);//outside of block not working

// const age = ['20','30','40' ];
// const OBJ = {
//    age: '22',
// }
// OBJ.age = "33"
// console.log(OBJ);

// let age
// function doSom() {
//    age = '500';
// }
// let age
// doSom();
// console.log(age);

// function demo() {
//    var a = 5;
//    var b = 6;
//    console.log(a+b);
// }
// var demo = (a, b) => {
//    console.log(a+b);

// }
// demo(60, 40);

// const bnt = document.querySelector('button');
// var fn = () => {
//    bnt.textContent = "success";
// }
// bnt.addEventListener('click', fn);

// function demo(a, b = a) {
//    console.log(a);
//    console.log(b);
//    return a == b;
// }
// console.log(demo(2));

// let name = "Nazmul Hossen";
// let age = 30;
// let ageField = "age";
// let Obj = {
//    "name": "Nzukkk",
//    age,
//    [ageField]: 50,
//    greet() {
//       console.log(this.name + " -- age:" + this.age);
//    },
// }
// console.log(Obj);
// Obj.greet();
// console.log(Obj.name);

// function demo(...toAdd) {
//    let result = 0;
//    for (let i = 0; i < toAdd.length; i++) {
//       result += toAdd[i];
//    }
//    return result;
// }
// console.log(demo(10,20,30,40,50));


// let num = [1, 2, 3, 4, 5];
// let newN = [...num,6, 7, 8, 9];
// console.log("Max num:" + Math.max(...newN)+ " -- Totla: "+ newN);

// let results = [3.8, 2.50, 4.19, 5.00];
// for (let res of results) {
//    console.log(res);
// }

// let numbers = [1, 2, 3, 4, 5];
// let [a, ...e] = numbers;
// console.log(a, e);
