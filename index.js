/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const input = document.getElementById("input");
const convertBtn = document.getElementById("convert-btn");
const lengthDisplay = document.getElementById("length-display");
const volumeDisplay = document.getElementById("volume-display");
const massDisplay = document.getElementById("mass-display");

console.log(input);
console.log(convertBtn);
console.log(lengthDisplay);
console.log(volumeDisplay);
console.log(massDisplay);

convertBtn.addEventListener("click", function () {
  let mtrToFeet = 3.281;
  let ltrToGallon = 0.264;
  let kgToPound = 2.204;

  lengthDisplay.textContent = `${input.value} meters = ${(input.value * mtrToFeet).toFixed(2)} feet
    | ${input.value} feet = ${(input.value / mtrToFeet).toFixed(2)} meters
    `;

  volumeDisplay.textContent = `${input.value} liters = ${(input.value * ltrToGallon).toFixed(2)} gallons
    | ${input.value} gallons = ${(input.value / ltrToGallon).toFixed(2)} liters
    `;

  massDisplay.textContent = `${input.value} kilos = ${(input.value * kgToPound).toFixed(2)} pounds
    | ${input.value} pounds = ${(input.value / kgToPound).toFixed(2)} kilos
    `;
});
