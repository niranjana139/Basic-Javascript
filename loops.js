let i = 1;
while (i <= 10) {
  console.log("Count using while loop is: " + i);
  i++;
}

let j = 1;
do {
  console.log("Value using do..while is: " + j);
  j++;
} while (j <= 3);


for (let i = 0; i < 3; i++) {
  console.log("Index using for loop: " + i);
}


let fruits = ["apple", "banana", "cherry"];
console.log("Iterate array using advanced for loop with of")
for (let fruit of fruits) {//of used to loop over values in an array or iterable.
  console.log(fruit);
}

let person = { name: "Alice", age: 25 };
console.log("Iterate json using advanced for loop with in")
for (let key in person) { //in used  to loop over object property names (keys).
  console.log(key + ": " + person[key]);
}

//for loop and while is entry controlled loop 



for(let k=1;k<=10;k++){
  if((k%2==0)&&(k%5==0)){
       console.log(k) 
  }
}