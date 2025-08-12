num=[1, 2, 3, 4, 5]
let newarr=num.filter((num)=>num%2===0).map((num)=>num*2)
console.log(newarr)


arr=["apple", "banana", "kiwi"]
newarr=arr.filter((arr1)=>arr1.length>4?arr1:null)
console.log(newarr)

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 17 },
  { name: "Charlie", age: 30 }
];
name=users.filter((user)=>user.age>18).map((user)=>user.name).sort()
console.log(name)

const products = [
  { name: "Laptop", price: 1200 },
  { name: "Phone", price: 800 },
  { name: "Tablet", price: 500 }
];
newarr=products.filter((pro)=>pro.price>600).map((pro)=>pro.name).join(' & ')
console.log(newarr)
