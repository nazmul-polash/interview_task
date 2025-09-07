// class Person{
//    constructor(name) {
//       this.name = name;
//    }
//    greet(){
//       console.log('my name is ' + this.name + ' my age is ' + this.age);
//    }
// }
// class Details extends Person{
//    constructor(age) {
//       super("Nazmul");
//       this.age = age
//    }
//    detail() {
//       this.greet();
//    }
// }
// let a = new Details('50');
// // a.detail();

// class Helper{
//    static demo(message) {
//       console.log(message);
//    }
// }
// Helper.demo('This is a demo function');

// class Test {
//    constructor(name) {
//       this._name = name;
//    }
//    get name() {
//       return this._name.toUpperCase();
//    }
//    set name(value) {
//       if (value.length > 2) {
//          this._name = value;
//       } else {
//          console.log("Rejected!");
//       }
//    }
//  }

// let test = new Test('Namzul');
// console.log(test.name);
// test.name = 'adsasdf';
// console.log(test.name);

// class convartableArray extends Array{
//    convert() {
//       let returnArray = [];
//       this.forEach(value => returnArray.push('Converted!' + value));
//       return returnArray;
//    }
// }
// let numberArray = new convartableArray();
// numberArray.push(1);
// numberArray.push(2);
// numberArray.push(3);
// console.log(numberArray.convert());


let array = [1, 2, 3];
array[Symbol.iterator] = function () {
   let nextValue = 10;
   return {
      next: function () {
         nextValue++;
         return {
            done: nextValue > 15 ? true :false,
            value:nextValue,
         }
      }
   }
}
for (let element of array) {
   console.log(element);
}

// let it = array[Symbol.iterator]();
// console.log(it.next());
// console.log(it.next());
// console.log(it.next());
// console.log(it.next());






