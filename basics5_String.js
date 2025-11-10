const Person=require('./basic7_class.js')//Import class

let day="tuesday "//Declaration of String
console.log(day.length)//Get the string length
let subday=day.slice(0,4)//Slice the string from index of 0 - 3
console.log(subday)
console.log(day[1])
let splitday=day.split("s")//Split the string by character 's'
console.log(splitday[1].length)
console.log(splitday[1].trim())//Trim the string 
console.log(splitday[0].trim())
console.log(splitday[1].trim().length)

let date='23'
let nextdate='27'
let diff=parseInt(nextdate)-parseInt(date)//parse the string to int
console.log(diff)
diff.toString()
let newquote=day+" is funday" //concatenation
console.log(newquote)
let val=newquote.indexOf("day",5)//Returns the position of the first occurrence of a substring.
console.log(val)

let value=newquote.indexOf("day")
let count=0

while(value!=-1) {//-1 is the default value of indexof()
    console.log("Found 'day' at index: " + value);
    count++
    
    value=newquote.indexOf("day",value+1)
    
}

console.log("Count of the occurence of days are "+count)
//create an object for Person 
let person = new Person('chris','snowdown')
console.log(person.fullname())