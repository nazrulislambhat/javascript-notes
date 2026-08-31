// // //Closures
// // // a function that remembers where it was defined with it slexical env menaing if a variable is in prant function & child is using it even when the parent is returned tthe child will still remember it

// // function createCounter() {
// //   let count = 0;

// //   function inc() {
// //     count++;
// //     console.log('Inc', count);
// //   }
// //   function dec() {
// //     count--;
// //     console.log('Decrement', count);
// //   }
// //   function total() {
// //     count;
// //     console.log('Total', count);
// //   }

// //   return { inc, dec, total };
// // }

// // let a = createCounter();
// // let b = createCounter();

// // a.inc(); //1
// // a.inc(); //2
// // b.inc(); //1

// // a.total(); //2
// // b.total(); //1

// // function outer() {
// //   let val = 10;
// //   function inner() {
// //     console.log(val);
// //   }
// //   val = 20;
// //   return inner;
// // }

// // const fn = outer();
// // fn();

// // //loop bug
// // function makeFns() {
// //   let fns = [];
// //   for (var i = 0; i < 3; i++) {
// //     fns.push(function () {
// //       console.log(i);
// //     });
// //   }
// //   return fns;
// // }

// // const fns = makeFns();
// // fns[0]();
// // fns[1]();
// // fns[2]();

// // const buttons = document.querySelectorAll('#btn');

// // for (let i = 0; i < buttons.length; i++) {
// //   buttons[i].addEventListener('click', function () {
// //     console.log(`Button ${i} clicked`);
// //   });
// // }

// // // function startTimer() {
// // //   let seconds = 0;
// // //   setInterval(function () {
// // //     seconds++;
// // //     console.log(seconds);
// // //   }, 1000);
// // // }

// // // startTimer();

// // function createUser(name) {
// //   let loginCount = 0;

// //   return {
// //     login: function () {
// //       loginCount++;
// //       console.log(`${name} logged in ${loginCount} times`);
// //     },
// //   };
// // }

// // const alice = createUser('Alice');
// // const bob = createUser('Bob');

// // alice.login();
// // alice.login();
// // bob.login();

// // async function fetchAndLog() {
// //   let status = 'pending';

// //   setTimeout(() => {
// //     status = 'done';
// //   }, 1000);

// //   console.log('Before wait:', status);

// //   await new Promise((resolve) => setTimeout(resolve, 2000));

// //   console.log('After wait:', status);
// // }

// // fetchAndLog();

// // for (var i = 1; i <= 3; i++) {
// //   setTimeout(function () {
// //     console.log(i);
// //   }, i * 1000);
// // }

// // for (let i = 1; i <= 3; i++) {
// //   setTimeout(function () {
// //     console.log(i);
// //   }, i * 1000);
// // }

// // for (var i = 1; i <= 3; i++) {
// //   (function (j) {
// //     setTimeout(function () {
// //       console.log(j);
// //     }, i * 1000);
// //   })(i);
// // }

// // function outer() {
// //   let x = 5;
// //   function inner() {
// //     console.log(x);
// //   }
// //   x = 50;
// //   return inner;
// // }
// // outer()();

// // function make() {
// //   let arr = [];
// //   for (let i = 0; i < 3; i++) {
// //     arr.push(() => console.log(i));
// //   }
// //   return arr;
// // }
// // const fns = make();
// // fns[0]();
// // fns[1]();
// // fns[2]();

// const obj = {
//   name: 'Widget',

//   // regularDelay: function () {
//   //   const self = this;
//   //   setTimeout(function () {
//   //     console.log('Regular:', this.name);
//   //   }, 100);
//   // },

//   regularDelay: function () {
//     setTimeout(
//       function () {
//         console.log('Regular:', this.name);
//       }.bind(this),
//       100,
//     );
//   },
//   // arrowDelay: function () {
//   //   setTimeout(() => {
//   //     console.log('Arrow:', this.name);
//   //   }, 100);
//   // },
// };

// obj.regularDelay();
// //obj.arrowDelay();

// const obj = {
//   name: 'Nazrul Islam',

//   greet: function () {
//     console.log('Hello -', this.name);
//   },
// };

// obj.greet(); //case 1

// const fn = obj.greet;
// fn();

// const car = {
//   brand: 'Toyota',
//   showBrand: function () {
//     console.log(this.brand);
//   },
// };

// const anotherCar = {
//   brand: 'Honda',
// };

// anotherCar.showBrand = car.showBrand;
// anotherCar.showBrand();

function a(x) {
  return function b(y) {
    return function c(z) {
      console.log(x, y, z);
    };
  };
}

a(1)(2)(3);
