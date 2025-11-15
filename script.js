let randomSon = Math.round(Math.random() * 5);
let son = prompt("0 dan 5 gacha bo'lgan sonni kiriting");

console.log("Random son", randomSon);

if (son == randomSon) {
    console.log("Siz random o‘ylagan sonni topdingiz");
    
} else {
    console.log("Siz random o‘ylagan sonni topa olmadingiz");
    
}