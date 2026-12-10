//This is my profile representation
const name = "Gogita";
const surname = "Kupatadze";
const age = 26;

let currentCity = "Chiatura";
let isDeveloper = false; //When I was 13

//But now I am a developer
isDeveloper = true;

//I moved to Tbilisi in 2019, SOOOO
currentCity = "Tbilisi";


console.log(`Hi, my name is ${name} ${surname} and I am ${age} years old. 
    I live in ${currentCity} and I am a developer - ${isDeveloper}. OR AM I? -_-`)

console.log(`isDeveloper variable is ${typeof isDeveloper}.\nname is ${typeof name} and age is ${typeof age}`)