num=[10, 15, 20, 25, 30]
newnum=num.filter((num)=>num>18).reduce((acc,val)=>acc+=val,0)
console.log(newnum)