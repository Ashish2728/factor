// ======================================
// TAB SWITCHING
// ======================================

const primeBtn = document.getElementById("primeBtn");
const hcfBtn = document.getElementById("hcfBtn");

const primeCalc = document.getElementById("primeCalc");
const hcfCalc = document.getElementById("hcfCalc");

primeBtn.addEventListener("click", () => {

    primeBtn.classList.add("active");
    hcfBtn.classList.remove("active");

    primeCalc.style.display = "block";
    hcfCalc.style.display = "none";

});

hcfBtn.addEventListener("click", () => {

    hcfBtn.classList.add("active");
    primeBtn.classList.remove("active");

    hcfCalc.style.display = "block";
    primeCalc.style.display = "none";

});

// ======================================
// PRIME FACTORIZATION
// ======================================

function calculatePrime() {

    let num = parseInt(document.getElementById("primeNumber").value);

    if (isNaN(num) || num <= 0) {
        alert("Please enter a positive whole number.");
        return;
    }

    let original = num;

    let factors = [];
    let power = {};

    for (let i = 2; i <= num; i++) {

        while (num % i === 0) {

            factors.push(i);

            power[i] = (power[i] || 0) + 1;

            num /= i;
        }

    }

    document.getElementById("primeFactors").textContent =
        factors.join(" × ");

    let powerText = "";

    for (let key in power) {

        if (power[key] === 1)
            powerText += key + " × ";

        else
            powerText += key + "^" + power[key] + " × ";

    }

    powerText = powerText.slice(0, -3);

    document.getElementById("primePowers").textContent = powerText;

    document.getElementById("isPrime").textContent =
        (factors.length === 1) ? "Yes" : "No";

}

document
    .getElementById("primeCalculate")
    .addEventListener("click", calculatePrime);

// ======================================
// SHOW THIRD NUMBER
// ======================================

const count = document.getElementById("count");

count.addEventListener("change", () => {

    if (count.value === "3")
        document.getElementById("thirdBox").style.display = "block";

    else
        document.getElementById("thirdBox").style.display = "none";

});

// ======================================
// HCF
// ======================================

function gcd(a, b) {

    while (b !== 0) {

        let temp = b;

        b = a % b;

        a = temp;

    }

    return Math.abs(a);

}

// ======================================
// LCM
// ======================================

function lcm(a, b) {

    return Math.abs(a * b) / gcd(a, b);

}

// ======================================
// HCF & LCM CALCULATE
// ======================================

function calculateHCFLCM() {

    let a = parseInt(document.getElementById("num1").value);

    let b = parseInt(document.getElementById("num2").value);

    if (isNaN(a) || isNaN(b)) {

        alert("Please enter valid numbers.");

        return;

    }

    let hcf;
    let lcmValue;

    if (count.value === "2") {

        hcf = gcd(a, b);

        lcmValue = lcm(a, b);

    }

    else {

        let c = parseInt(document.getElementById("num3").value);

        if (isNaN(c)) {

            alert("Please enter third number.");

            return;

        }

        hcf = gcd(gcd(a, b), c);

        lcmValue = lcm(lcm(a, b), c);

    }

    document.getElementById("hcfResult").textContent = hcf;

    document.getElementById("lcmResult").textContent = lcmValue;

}

document
    .getElementById("hcfCalculate")
    .addEventListener("click", calculateHCFLCM);

// ======================================
// ENTER KEY SUPPORT
// ======================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        if (primeCalc.style.display !== "none")
            calculatePrime();

        else
            calculateHCFLCM();

    }

});