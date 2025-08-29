//sets
//iterable h to for of loop lga skte h

const numbers = new Set()
numbers.add(1)
numbers.add(2)
numbers.add(3)
numbers.add(4)
numbers.add(5)
numbers.add(6)
for(let number of numbers)
{
    console.log(number)
}

//for example agr kisi array me se unique element chahiye hoto use kr skte h

const myArray = [1,2,3,3,5,6,5,6]
const uniqueElements = new Set(myArray)
console.log(uniqueElements)
console.log(myArray)

