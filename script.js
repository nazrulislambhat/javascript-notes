var x = 1;

console.log(x); // 1

function someFunction() {
  var x = 10;
  console.log(x); // 10
}

console.log(x); // 1

someFunction(); // 10
