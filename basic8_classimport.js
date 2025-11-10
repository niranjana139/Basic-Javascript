import { Person } from './basic7_class.js'
class Pet extends Person{
    get location(){
        return "New York"
    }
    constructor(firstname,lastname){
        super(firstname,lastname)
    }
    
}
let pet=new Pet("sam","sandy")
pet.fullname();
console.log(pet.location)