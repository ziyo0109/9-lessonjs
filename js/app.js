// Scope => Global scope, Function scope
// Global scope - yuqorida bir o'zgaruvchi ochasiz va undan hamma foydalanadi( function ham, console ham)
let num = 5;
function son () {
    console.log(num);
}
son();
console.log(num);

// function scope - siz functionni ichiga o'zgaruvchi ochasiz undan faqat funtion foydalanadi
function pow() {
    let a = 7;
    console.log ( a * 2);
}
pow();
// console.log (a);

// Bloge scope => { let, const} object ichida let va const block scope bo'ladi var esa yoq
{
    let s = 'salom';
    console.log(s);
}
// console.log(s);Reference error

{
    const count = 9000;
    console.log(count);
}
// console.log (count); Reference error
// var block scope emas !!!

{
    var f = 78 ;
}
console.log(f);

// function: function declaration
let a = 5;
let b = 4;
function add(a, b) {
    return a + b;
}
console.log(add(30,15));

// sizga 3 ta qiymat berilgan ularni yigindisini toping function bn 
function addNumber( a, b, c) {
    return a + b + c;
}
console.log (addNumber(15, 17, 1517));

let weatherApp = prompt("xavo qanday (issiq, sovuq)?")
function weather () {
    if (weatherApp === 'issiq') {
        return 'Juda issiq';
    } else {
        return 'Qahraton';
    }
}
console.log(weather());