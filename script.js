function calculate(){
    let weightInput = prompt("Enter your weight");
    let heightInput = prompt("Enter your height in CM");

    let weight = parseFloat(weightInput);
    let heightcm = parseFloat(heightInput);

    let height = heightcm / 100;
    let bmi = weight / (height * height);

    document.getElementById("result").innerHTML = `Your BMI is: ${bmi.toFixed(2)}`;



}