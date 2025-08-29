//sets

const items = ["item1","item2","item3"]
const numbers = new Set()
numbers.add(1)
numbers.add(2)
numbers.add(items)
if(numbers.has(1))
{
    console.log("1 is present")          //yeh chck krne k liye h k koi value set me presnt
}                                       //hai ya nahi
else{
    console.log("1 is not present")
}
console.log(numbers)