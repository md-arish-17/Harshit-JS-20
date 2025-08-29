//splice method
//deleted items ko ek array me store krke dekh skte h konsa item delete hua h
const array = ["item1","item2","item3"]
// const deleteItem = array.splice(1,2)
// console.log("deleted item ", deleteItem)
// array.splice(1,2)
// console.log(array)


//ese krke delete krke insert kr skte hai52

const deleteItem = array.splice(1,2,"inserted item1","inserted item2")
console.log(deleteItem)
console.log(array)
