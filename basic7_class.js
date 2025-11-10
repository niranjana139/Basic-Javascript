//Defining a class
class Person{
    age = 25 //Property of class
    get location(){//getter method
        return "canada"
    }
    //constructor
    constructor(firstname,lastname){
        this.firstname=firstname
        this.lastname=lastname
    }
    fullname(){
        console.log(this.firstname+" "+this.lastname)
    }
}

export { Person };

    //create an object for person
    //let person=new Person()
    //console.log(person.age)
    //console.log(person.location)
    //person=new Person("Tim","Joe")
    //console.log(person.fullname())
    //let person1=new Person("chris","John")
    //console.log(person1.fullname())