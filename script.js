var age = document.getElementById("age");
var height = document.getElementById("height");
var weight = document.getElementById("weight");
var male = document.getElementById("m");
var female = document.getElementById("f");
var form = document.getElementById("form");
let resultarea = document.querySelector(".comment");

modelcontent = document.querySelector("model.content");
modeltext = document.querySelector("modeltext");
var model = document.getElementById("mymodel");
var span = document.getElementsByClassName("close")[0];

function calculate() {
    if (age.value == '' || height.value == '' || weight.value == '' || (male.checked == false && female.checked == false)) {
        model.style.display = "block";
        modeltext.innerHTML = 'All feilds required';
    } else {
        countBMI();

    }
}

function countBMI() {
    var p = [age.value, height.value, weight.value];
    if (male.checked) {
        p.push("male");
    } else if (female.checked) {
        p.push("female")
    }


    var BMI = Number(p[2]) / Number(p[1]) / 100 * Number(p[1] / 100);

    var result = '';
    if (BMI < 18.5) {
        result = 'Underweight';
    } else if (18.5 <= BMI && BMI <= 24.9) {


        result = 'Healthy';
    } else if (25 <= BMI && BMI <= 29.9) {


        result = 'Overweight';
    } else if (30 <= BMI && BMI <= 34.9) {


        result = 'Obese';
    } else if (35 <= BMI) {
        result = 'Extremely obese';

    }

    resultarea.style.display = "block";
    document.querySelector(".comment").innerHTML = 'You are <span id="comment">${result}</span>';
    document.querySelector("#result").innerHTML = BMI.toFixed(2)
}

// when the user clicks on <span> (x),close the model
span.onclick = function () {
    model.style.display = "none";
}

// when the user clicks anywhere outside of the model, close it
window.onclick = function (event) {
    if (event.target == modal) {
        model.style.display = "none";
    }
}










