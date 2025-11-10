//javascript objects

let person={
    firstname:"Tim",
    lastname:"John",
    age:29,
    fullname:function(){
        console.log(this.firstname+" "+this.lastname)
    }
};
console.log(person.firstname)
console.log(person.lastname)
person.fullname()
console.log(person['lastname'])

person.gender="male"//Adding new property called gender
console.log(person)

delete person.gender //Remove gender from the object
console.log(person)
console.log(person.fullname)

for(let key in person){
    console.log(person[key])
}