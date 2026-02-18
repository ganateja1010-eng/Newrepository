let anchor = document.getElementsByTagName("a")[0];
console.log(anchor);
anchor.addEventListener("click",(a)=>{
    a.preventDefault();
    console.log("prevented");

})
let form = document.getElementsByTagName("Form")[0];
// console.log(anchor);
    form.addEventListener("submit",(fr)=>{
    fr.preventDefault();
    console.log("default action of form is prevebted")
})

//conditions

let a=1;
let b=1;
let c=3;

if(a===b)
{
    console.log("a and b is equal");
}
else if(a==c)
{
    console.log("a and c is equal");
}
else
{
    console.log("its is not equals")
}

let v1="gana";
console.log(v1);
console.log(v1.toUpperCase())

let v2="GANA";
console.log(v2);
console.log(v2.toLowerCase())