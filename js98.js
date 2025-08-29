//Sets (it is iterable)
//store data
//Sets also have its own method
//no-index based access
//order is not guaranteed
//unique items only (no duplicates are allowed)

const items = ["item1","item2","item3"]
// const numbers = new Set([1,2,3,3])
// console.log(numbers)
// // console.log(numbers[0])

// const string = new Set("abc")
// console.log(string)

// //kbhi kbhi hum empty set bhi rkhte h example niche h

const newNumber = new Set()
newNumber.add(1)
newNumber.add(2)
// newNumber.add(2)// duplicate h add nhi hoga isiliye abb yeh
newNumber.add(items)
// newNumber.add(items)// duplicate h add nhi hoga isiliye abb yeh
newNumber.add(["item1","item2"])
newNumber.add(["item1","item2"]) // add ho jayega kyuki elements same h lekin array alag h dono
console.log(newNumber)

 