var marks=Array(6)//Declare an array with length of 6
var marks=new Array(20,30,45,25,79,90)//Declare array with pre-defined array
var marks=[20,30,45,25,79,90]//Declare array in another method
console.log(marks[2]) 
marks[3]=100
console.log(marks)
console.log(marks.length)//get the length
marks.push(200)//Add an element to array in the end
console.log(marks)
marks.pop()//Remove last element of array
console.log(marks+"\t"+marks.length)
marks.unshift(75)//Add as first element of array
console.log(marks+"\t"+marks.length)
marks.shift()//Remove the first element of array

console.log(marks+"\t"+marks.length)
console.log(marks.indexOf(79))//Search index of provided value
console.log(marks.includes(45))//Searching element present or not. Returns true/false
var submarks=marks.slice(2,5)//slice is used to extract sub array with index value 2,3 &4
console.log(submarks)
var sum=0 //Find sum using for loop
for(let i=0;i<marks.length;i++){
    sum+=marks[i];
}
console.log("Sum is "+sum)
//Find sum of array using reduce method. Reduce method helps to perform basic arithmetic operations 
let total=marks.reduce((sum,mark)=> sum+mark,0)
console.log("Total is "+total)
//Store even data of given array
let even_scores=[]
var scores=[12,13,14,16]
for(let i=0;i<scores.length;i++){
    if(scores[i]%2==0){
        even_scores.push(scores[i])
    }
}
console.log(even_scores)

//Store even data to an array using filter method
let newFilterEvenScore=scores.filter(score=>score%2==0)
console.log(newFilterEvenScore)  

//Reduce,filter methods are specific to arrays
let mappedarray=newFilterEvenScore.map(score=>score*3)
//map() iterate over an array, apply a function to each element, and return a new array with the results — without modifying the original array.
console.log(mappedarray)

let totalval=mappedarray.reduce((sum,val)=>sum+val,0)
console.log(totalval)

var score1=[12,13,14,16]
let sum_value=score1.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0)
console.log(sum_value)

let fruits=["banana","grape","mango","orange","apple"]
console.log(fruits.sort())//Sort in ascending order
console.log(fruits.reverse())//Sort in descending order

var scores=[12,19,16,14,0o3]
console.log(scores.sort())
scores.sort(function(a,b){
    return a-b
});
console.log(scores.sort((a,b)=>a-b))//sort in ascending order
console.log(scores.sort((a,b)=>b-a))//sort in descending format