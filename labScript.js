// results go in this div, document.writeln would wipe the buttons
var output = document.getElementById("output");

// Q1: message in h1 to h6
function question1() {
    var msg = prompt("Enter a message:");
    if (msg === null) return;

    for (var i = 1; i <= 6; i++) {
        output.innerHTML += "<h" + i + ">" + msg + "</h" + i + ">";
    }
}

// Q2: sum n values, stop at 0 or when sum > 100
function question2() {
    var sum = 0;
    var n = prompt("How many values?");

    for (var i = 0; i < n && sum <= 100; i++) {
        var input = prompt("Enter a number (0 to stop):");

        if (input === null || input === "" || isNaN(input)) {
            console.log("Bad input, stopping.");
            break;
        }

        var value = Number(input);
        if (value === 0) break;

        sum += value;
    }

    console.log("Sum: " + sum);
    output.innerHTML += "Sum: " + sum + "<br>";
}

// Q3: max of two numbers using ternary
function question3() {
    var a = Number(prompt("First number:"));
    var b = Number(prompt("Second number:"));

    var max = a > b ? a : b;

    console.log("Max: " + max);
    output.innerHTML += "Max: " + max + "<br>";
}

// Q4: is x divisible by y only, z only, or both
function checkDivisibility(x, y, z) {
    if (x % y === 0 && x % z === 0) {
        return x + " is divisible by both " + y + " and " + z;
    } else if (x % y === 0) {
        return x + " is divisible by " + y + " only";
    } else if (x % z === 0) {
        return x + " is divisible by " + z + " only";
    } else {
        return x + " is divisible by neither " + y + " nor " + z;
    }
}

function question4() {
    var x = Number(prompt("x:"));
    var y = Number(prompt("y:"));
    var z = Number(prompt("z:"));

    var result = checkDivisibility(x, y, z);
    console.log(result);
    output.innerHTML += result + "<br>";
}

// Q5: multiples of 3 and 5 in a range, with the total sum
function question5() {
    var start = Number(prompt("Start of range:"));
    var end = Number(prompt("End of range:"));

    var list3 = "";
    var list5 = "";
    var count3 = 0;
    var count5 = 0;
    var total = 0;

    for (var i = start; i <= end; i++) {
        if (i % 3 === 0) {
            list3 += (count3 > 0 ? "," : "") + i;
            count3++;
            total += i;
        }
        if (i % 5 === 0) {
            list5 += (count5 > 0 ? "," : "") + i;
            count5++;
            total += i;
        }
    }

    var text = "Multiples of 3 (" + count3 + "): " + list3 + "<br>" +
        "Multiples of 5 (" + count5 + "): " + list5 + "<br>" +
        "Total sum is " + total + "<br>";

    console.log(text.replaceAll("<br>", "\n"));
    output.innerHTML += text;
}

// Q6: star triangle
function question6() {
    var rows = Number(prompt("Number of rows:"));

    for (var i = 1; i <= rows; i++) {
        var line = "";
        for (var j = 1; j <= i; j++) {
            line += "*";
        }
        console.log(line);
        output.innerHTML += line + "<br>";
    }
}
