

// SHARED OUTPUT FUNCTION


function showOutput(result) {
    document.getElementById("output").innerHTML = result;
}



// ASSIGNMENT 2 VARIABLES FOR STRINGS


var username;

var myName = "Your Full Name";
var message = "Hello World";

var studentName = "Jhone Doe";
var studentAge = "15 years old";
var course = "Certified Mobile Application Development";

var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";

var email = "example@example.com";
var book = "A smarter way to learn JavaScript";

var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";



// ASSIGNMENT 3 VARIABLES FOR NUMBERS


var age = 20;
var visitCount = 14;
var birthYear = 1990;

var visitorName = "John Doe";
var productTitle = "T-shirt";
var quantity = 5;



// ASSIGNMENT 4 VARIABLE NAMES


// Q1
var firstName, lastName, userAge;

function runAssignment4Q1() {
    firstName = "Aina";
    lastName = "Alyana";
    userAge = 23;

    showOutput(
        "Three variables declared<br>" +
        "firstName = " + firstName + "<br>" +
        "lastName = " + lastName + "<br>" +
        "userAge = " + userAge
    );
}

// Q2
var legalVariableNames = [
    "userName",
    "user_age",
    "$price",
    "_count",
    "firstName2"
];

var illegalVariableNames = [
    "2name",
    "user-name",
    "user name",
    "var",
    "@price"
];

function runAssignment4Q2() {
    showOutput(
        "<strong>Legal variable names</strong><br>" +
        legalVariableNames.join("<br>") +
        "<br><br><strong>Illegal variable names</strong><br>" +
        illegalVariableNames.join("<br>")
    );
}

// Q3
function runAssignment4Q3() {
    showOutput(
        "<h3>Rules for naming JS variables</h3>" +
        "Variable names can contain letters, numbers, $ and _.<br>" +
        "Variable names must begin with a letter, $ or _.<br>" +
        "Variable names are case sensitive.<br>" +
        "Variable names should not be JavaScript keywords."
    );
}



// ASSIGNMENT 5 MATH EXPRESSIONS


// Q1
function runAssignment5Q1() {
    var number1 = 3;
    var number2 = 5;
    var sum = number1 + number2;

    showOutput("Sum of " + number1 + " and " + number2 + " is " + sum);
}

// Q2
function runAssignment5Q2() {
    var number1 = 10;
    var number2 = 5;

    showOutput(
        "Subtraction " + (number1 - number2) +
        "<br>Multiplication " + (number1 * number2) +
        "<br>Division " + (number1 / number2) +
        "<br>Modulus " + (number1 % number2)
    );
}

// Q3
function runAssignment5Q3() {
    var number;

    var result = "Value after declaration " + number + "<br>";

    number = 5;
    result += "Initial value " + number + "<br>";

    number++;
    result += "After increment " + number + "<br>";

    number += 7;
    result += "After addition " + number + "<br>";

    number--;
    result += "After decrement " + number + "<br>";

    result += "Remainder " + (number % 3);

    showOutput(result);
}

// Q4
function runAssignment5Q4() {
    var ticketPrice = 600;
    var numberOfTickets = 5;
    var totalCost = ticketPrice * numberOfTickets;

    showOutput(
        "Price of one ticket " + ticketPrice + " PKR<br>" +
        "Number of tickets " + numberOfTickets + "<br>" +
        "Total cost " + totalCost + " PKR"
    );
}

// Q5
function runAssignment5Q5() {
    var tableNumber = Number(prompt("Enter a number"));

    if (!Number.isFinite(tableNumber)) {
        showOutput("Please enter a valid number.");
        return;
    }

    var result = "<strong>Table of " + tableNumber + "</strong><br>";

    for (var i = 1; i <= 10; i++) {
        result += tableNumber + " x " + i + " = " +
            (tableNumber * i) + "<br>";
    }

    showOutput(result);
}

// Q6
function runAssignment5Q6() {
    var celsius = 25;
    var fahrenheit = (celsius * 9 / 5) + 32;

    var fahrenheitInput = 70;
    var celsiusResult = (fahrenheitInput - 32) * 5 / 9;

    showOutput(
        celsius + "°C = " + fahrenheit + "°F<br>" +
        fahrenheitInput + "°F = " + celsiusResult + "°C"
    );
}

// Q7
function runAssignment5Q7() {
    var priceOfItem1 = 650;
    var priceOfItem2 = 100;

    var quantityOfItem1 = 3;
    var quantityOfItem2 = 7;

    var shippingCharges = 100;

    var totalCost =
        (priceOfItem1 * quantityOfItem1) +
        (priceOfItem2 * quantityOfItem2) +
        shippingCharges;

    showOutput(
        "<h3>Shopping Cart</h3>" +
        "Price of item 1 " + priceOfItem1 + "<br>" +
        "Quantity of item 1 " + quantityOfItem1 + "<br>" +
        "Price of item 2 " + priceOfItem2 + "<br>" +
        "Quantity of item 2 " + quantityOfItem2 + "<br>" +
        "Shipping charges " + shippingCharges + "<br>" +
        "<strong>Total cost " + totalCost + "</strong>"
    );
}

// Q8
function runAssignment5Q8() {
    var totalMarks = 980;
    var marksObtained = 804;

    var percentage = (marksObtained / totalMarks) * 100;

    showOutput(
        "<h3>Marks Sheet</h3>" +
        "Total marks " + totalMarks + "<br>" +
        "Marks obtained " + marksObtained + "<br>" +
        "Percentage " + percentage + "%"
    );
}

// Q9
function runAssignment5Q9() {
    var usDollars = 10;
    var saudiRiyals = 25;

    var totalCurrencyInPKR =
        (usDollars * 104.80) + (saudiRiyals * 28);

    showOutput(
        "<h3>Currency in PKR</h3>" +
        "US Dollars " + usDollars + "<br>" +
        "Saudi Riyals " + saudiRiyals + "<br>" +
        "Total currency in PKR " + totalCurrencyInPKR
    );
}

// Q10
function runAssignment5Q10() {
    var number = 10;
    var result = ((number + 5) * 10) / 2;

    showOutput(
        "Initial number " + number +
        "<br>Result " + result
    );
}

// Q11
function runAssignment5Q11() {
    var currentYear = new Date().getFullYear();
    var birthYearForAge = 1992;

    var possibleAge1 = currentYear - birthYearForAge;
    var possibleAge2 = possibleAge1 - 1;

    showOutput(
        "<h3>Age Calculator</h3>" +
        "Current Year " + currentYear + "<br>" +
        "Birth Year " + birthYearForAge + "<br>" +
        "Age " + possibleAge2 + " or " + possibleAge1
    );
}

// Q12
function runAssignment5Q12() {
    var radius = 20;
    var pi = 3.142;

    var circumference = 2 * pi * radius;
    var area = pi * radius * radius;

    showOutput(
        "<h3>The Geometrizer</h3>" +
        "Radius " + radius + "<br>" +
        "Circumference " + circumference + "<br>" +
        "Area " + area
    );
}

// Q13
function runAssignment5Q13() {
    var favoriteSnack = "chocolate chip";
    var currentAge = 15;
    var maximumAge = 65;
    var amountPerDay = 3;

    var totalSnacks =
        (maximumAge - currentAge) * 365 * amountPerDay;

    showOutput(
        "<h3>Lifetime Supply Calculator</h3>" +
        "Favourite snack " + favoriteSnack + "<br>" +
        "Current age " + currentAge + "<br>" +
        "Maximum age " + maximumAge + "<br>" +
        "Snacks per day " + amountPerDay + "<br>" +
        "You will need " + totalSnacks + " " +
        favoriteSnack + " until age " + maximumAge
    );
}



// ASSIGNMENT 9-10
// USER INPUT & CONDITIONAL STATEMENTS


// Q1
function a910q1() {
    var city = prompt("Enter your city");

    showOutput(
        city && city.toLowerCase() === "karachi"
        ? "Welcome to city of lights"
         "Welcome to " + (city || "visitor")
    );
}

// Q2
function a910q2() {
    var gender = prompt("Enter gender (male/female)");

    if (!gender) return;

    gender = gender.toLowerCase();

    showOutput(
        gender === "male"
        ? "Good Morning Sir."
         gender === "female"
        ? "Good Morning Ma’am."
         "Please enter male or female."
    );
}

// Q3
function a910q3() {
    var color = prompt("Enter traffic signal color");

    if (!color) return;

    color = color.toLowerCase();

    showOutput(
        color === "red" ? "Must Stop" 
        color === "yellow" ? "Ready to move" 
        color === "green" ? "Move now" 
        "Invalid signal color"
    );
}

// Q4
function a910q4() {
    var fuel = Number(prompt("Enter remaining fuel in litres"));

    showOutput(
        Number.isFinite(fuel)
        ? fuel < 0.25
            ? "Please refill the fuel in your car"
             "You have enough fuel."
         "Enter a valid number."
    );
}

// Q5
function a910q5() {
    var output = [];

    var a = 4;
    if (++a === 5) output.push("Given condition for variable a is true");

    var b = 82;
    if (b++ === 83) output.push("Given condition for variable b is true");

    var c = 12;

    if (c++ === 13) output.push("Condition 1 is true");
    if (c === 13) output.push("Condition 2 is true");
    if (++c < 14) output.push("Condition 3 is true");
    if (c === 14) output.push("Condition 4 is true");

    var materialCost = 20000;
    var laborCost = 2000;
    var totalCost = materialCost + laborCost;

    if (totalCost === laborCost + materialCost) {
        output.push("The cost equals");
    }

    if (true) output.push("True");

    if ("car" < "cat") output.push("car is smaller than cat");

    showOutput(output.join("<br>"));
}

// Q6
function a910q6() {
    var m1 = Number(prompt("Marks in subject 1"));
    var m2 = Number(prompt("Marks in subject 2"));
    var m3 = Number(prompt("Marks in subject 3"));
    var total = Number(prompt("Total marks"));

    if (![m1, m2, m3, total].every(Number.isFinite) || total <= 0) {
        return showOutput("Enter valid marks.");
    }

    var obtained = m1 + m2 + m3;
    var percentage = obtained / total * 100;

    var grade =
        percentage >= 80 ? "A-one" 
        percentage >= 70 ? "A" 
        percentage >= 60 ? "B"  "Fail";

    var remarks =
        percentage >= 80 ? "Excellent" 
        percentage >= 70 ? "Good" 
        percentage >= 60 ? "You need to improve"  "Sorry";

    showOutput(
        "<h3>Marks Sheet</h3>" +
        "Total marks " + total + "<br>" +
        "Marks obtained " + obtained + "<br>" +
        "Percentage " + percentage.toFixed(2) + "%<br>" +
        "Grade " + grade + "<br>" +
        "Remarks " + remarks
    );
}

// Q7
function a910q7() {
    var secret = 7;
    var guess = Number(prompt("Guess a number from 1 to 10"));

    showOutput(
        guess === secret
        ? "Bingo! Correct answer"
         guess + 1 === secret
        ? "Close enough to the correct answer"
         "Try again!"
    );
}

// Q8
function a910q8() {
    var num = Number(prompt("Enter a number"));

    showOutput(
        Number.isFinite(num)
        ? num % 3 === 0 ? "Divisible by 3"  "Not divisible by 3"
         "Invalid number"
    );
}

// Q9
function a910q9() {
    var num = Number(prompt("Enter a number"));

    showOutput(
        Number.isFinite(num)
        ? num % 2 === 0 ? "Even number"  "Odd number"
         "Invalid number"
    );
}

// Q10
function a910q10() {
    var temperature = Number(prompt("Enter temperature"));

    var result =
        !Number.isFinite(temperature) ? "Invalid temperature" 
        temperature > 40 ? "It is too hot outside." 
        temperature > 30 ? "The Weather today is Normal." 
        temperature > 20 ? "Today's Weather is cool." 
        temperature > 10 ? "OMG! Today's weather is so Cool." 
        "It is very cold outside.";

    showOutput(result);
}

// Q11
function a910q11() {
    var a = Number(prompt("Enter first number"));
    var b = Number(prompt("Enter second number"));
    var operator = prompt("Enter operation (+, -, *, /, %)");

    var result;

    if (![a, b].every(Number.isFinite)) {
        return showOutput("Enter valid numbers.");
    }

    if (operator === "+") result = a + b;
    else if (operator === "-") result = a - b;
    else if (operator === "*") result = a * b;
    else if (operator === "/" && b !== 0) result = a / b;
    else if (operator === "%" && b !== 0) result = a % b;
    else return showOutput("Invalid operation or division by zero.");

    showOutput("Result " + result);
}



// ASSIGNMENT 12-13
// IF, ELSE & ELSE IF


// Q1
function a1213q1() {
    var ch = prompt("Enter one character");

    if (!ch || ch.length !== 1) {
        return showOutput("Enter exactly one character.");
    }

    var code = ch.charCodeAt(0);

    showOutput(
        code >= 48 && code <= 57 ? "Number" 
        code >= 65 && code <= 90 ? "Uppercase letter" 
        code >= 97 && code <= 122 ? "Lowercase letter" 
        "Other character"
    );
}

// Q2
function a1213q2() {
    var a = Number(prompt("Enter first integer"));
    var b = Number(prompt("Enter second integer"));

    showOutput(
        !Number.isInteger(a) || !Number.isInteger(b)
        ? "Enter integers."
         a > b ? a + " is larger."
         b > a ? b + " is larger."
         "Both integers are equal."
    );
}

// Q3
function a1213q3() {
    var num = Number(prompt("Enter number"));

    showOutput(
        num > 0 ? "Positive" 
        num < 0 ? "Negative" 
        "Zero"
    );
}

// Q4
function a1213q4() {
    var ch = prompt("Enter one character");

    showOutput(
        !!ch && ch.length === 1 &&
        "aeiou".includes(ch.toLowerCase())
        ? "true"  "false"
    );
}

// Q5
function a1213q5() {
    var correctPassword = "javascript123";
    var password = prompt("Enter your password");

    showOutput(
        !password ? "Please enter your password" 
        password === correctPassword
        ? "Correct! The password you entered matches the original password"
         "Incorrect password"
    );
}

// Q6
function a1213q6() {
    var greeting;
    var hour = 13;

    if (hour < 18) {
        greeting = "Good day";
    } else {
        greeting = "Good evening";
    }

    showOutput(greeting);
}

// Q7
function a1213q7() {
    var time = Number(prompt("Enter time in 24-hour format (e.g. 1900)"));

    var hour = Math.floor(time / 100);
    var minutes = time % 100;

    if (
        !Number.isInteger(time) ||
        time < 0 ||
        time > 2359 ||
        minutes > 59
    ) {
        return showOutput("Invalid time.");
    }

    showOutput(
        hour < 12 ? "Good morning!" 
        hour < 17 ? "Good afternoon!" 
        hour < 21 ? "Good evening!" 
        "Good night!"
    );
}



// ASSIGNMENT 13-15
// ARRAYS


// Q1-Q6
function a1315q1() {
    var studentNames = [];
    var studentNamesObject = new Array();

    var strings = ["Ali", "Sara", "Ahmed"];
    var numbers = [10, 20, 30];
    var booleans = [true, false, true];
    var mixed = ["Aina", 18, true];

    showOutput(
        "Empty literal " + JSON.stringify(studentNames) +
        "<br>Empty object " + JSON.stringify(studentNamesObject) +
        "<br>Strings " + strings +
        "<br>Numbers " + numbers +
        "<br>Boolean " + booleans +
        "<br>Mixed " + mixed
    );
}

// Q7
function a1315q7() {
    var qualifications = [
        "SSC", "HSC", "BCS", "BS",
        "BCOM", "MS", "M. Phil.", "PhD"
    ];

    showOutput(
        qualifications.map(function(item, index) {
            return (index + 1) + ") " + item;
        }).join("<br>")
    );
}

// Q8
function a1315q8() {
    var names = ["Michael", "John", "Tony"];
    var scores = [320, 230, 480];

    showOutput(
        names.map(function(name, index) {
            return "Score of " + name + " is " + scores[index] +
                ". Percentage " + (scores[index] / 500 * 100) + "%";
        }).join("<br>")
    );
}

// Q9
function a1315q9() {
    var colors = ["Red", "Green", "Blue"];
    var output = ["Initial " + colors];

    var color = prompt("Color to add at beginning");
    if (color) colors.unshift(color);

    output.push("After beginning " + colors);

    color = prompt("Color to add at end");
    if (color) colors.push(color);

    output.push("After end " + colors);

    colors.unshift("Purple", "Orange");
    output.push("After adding two at beginning " + colors);

    colors.shift();
    output.push("After deleting first " + colors);

    colors.pop();
    output.push("After deleting last " + colors);

    var index = Number(prompt("Index to insert color"));
    color = prompt("Color name");

    if (color && Number.isInteger(index) && index >= 0 && index <= colors.length) {
        colors.splice(index, 0, color);
    }

    output.push("After insertion " + colors);

    index = Number(prompt("Index to delete from"));
    var count = Number(prompt("How many colors to delete"));

    if (Number.isInteger(index) && Number.isInteger(count) && index >= 0 && count >= 0) {
        colors.splice(index, count);
    }

    output.push("Final array " + colors);

    showOutput(output.join("<br>"));
}

// Q10
function a1315q10() {
    var scores = [320, 230, 480, 120, 350];

    scores.sort(function(a, b) {
        return a - b;
    });

    showOutput(scores.join(", "));
}

// Q11
function a1315q11() {
    var cities = [
        "Karachi", "Lahore", "Islamabad",
        "Quetta", "Peshawar"
    ];

    var selectedCities = cities.slice(0, 3);

    showOutput(selectedCities.join(", "));
}

// Q12
function a1315q12() {
    var arr = ["This ", " is ", " my ", " cat"];

    showOutput(arr.join(""));
}

// Q13 FIFO
function a1315q13() {
    var queue = [];

    queue.push("Keyboard");
    queue.push("Mouse");
    queue.push("Monitor");

    var output = ["Queue " + queue];

    output.push("Removed " + queue.shift());
    output.push("Removed " + queue.shift());
    output.push("Remaining " + queue);

    showOutput(output.join("<br>"));
}

// Q14 LIFO
function a1315q14() {
    var stack = [];

    stack.push("Keyboard");
    stack.push("Mouse");
    stack.push("Monitor");

    var output = ["Stack " + stack];

    output.push("Removed " + stack.pop());
    output.push("Removed " + stack.pop());
    output.push("Remaining " + stack);

    showOutput(output.join("<br>"));
}

// Q15
function a1315q15() {
    var brands = [
        "Apple", "Samsung", "Motorola",
        "Nokia", "Sony", "Haier"
    ];

    showOutput(
        "<select>" +
        brands.map(function(brand) {
            return "<option>" + brand + "</option>";
        }).join("") +
        "</select>"
    );
}



// ASSIGNMENT 17-20
// ARRAYS AND LOOPS


// Q1
function a1720q1() {
    var multiArray = [[], [], []];

    showOutput(JSON.stringify(multiArray));
}

// Q2
function a1720q2() {
    var matrix = [
        [0, 1, 2, 3],
        [1, 0, 1, 2],
        [2, 1, 0, 1]
    ];

    showOutput(
        matrix.map(function(row) {
            return row.join(" &nbsp; ");
        }).join("<br>")
    );
}

// Q3
function a1720q3() {
    var result = "";

    for (var i = 1; i <= 10; i++) {
        result += i + "<br>";
    }

    showOutput(result);
}

// Q4
function a1720q4() {
    var num = Number(prompt("Enter table number"));
    var length = Number(prompt("Enter table length"));

    if (
        !Number.isFinite(num) ||
        !Number.isInteger(length) ||
        length < 1
    ) {
        return showOutput("Enter valid values.");
    }

    var result = "";

    for (var i = 1; i <= length; i++) {
        result += num + " x " + i + " = " +
            (num * i) + "<br>";
    }

    showOutput(result);
}

// Q5
function a1720q5() {
    var fruits = [
        "apple", "banana", "mango",
        "orange", "strawberry"
    ];

    var result = "";

    for (var i = 0; i < fruits.length; i++) {
        result += fruits[i] + "<br>";
    }

    showOutput(result);
}

// Q6
function a1720q6() {
    var counting = "";
    var reverse = "";
    var even = "";
    var odd = "";
    var series = "";

    for (var i = 1; i <= 15; i++) {
        counting += i + ", ";
    }

    for (var j = 10; j >= 1; j--) {
        reverse += j + ", ";
    }

    for (var k = 0; k <= 20; k += 2) {
        even += k + ", ";
    }

    for (var m = 1; m < 20; m += 2) {
        odd += m + ", ";
    }

    for (var n = 2; n <= 20; n += 2) {
        series += n + "k, ";
    }

    showOutput(
        "Counting " + counting +
        "<br>Reverse counting " + reverse +
        "<br>Even " + even +
        "<br>Odd " + odd +
        "<br>Series " + series
    );
}

// Q7
function a1720q7() {
    var bakery = [
        "cake", "apple pie", "cookie",
        "chips", "patties"
    ];

    var item = prompt("Welcome to ABC Bakery. What do you want to order?");

    if (!item) return;

    var index = bakery.indexOf(item.toLowerCase());

    showOutput(
        index !== -1
        ? item + " is available at index " + index + " in our bakery."
         "We are sorry. " + item + " is not available in our bakery."
    );
}

// Q8
function a1720q8() {
    var A = [24, 53, 78, 91, 12];
    var largest = A[0];

    for (var i = 1; i < A.length; i++) {
        if (A[i] > largest) {
            largest = A[i];
        }
    }

    showOutput("Largest number " + largest);
}

// Q9
function a1720q9() {
    var A = [24, 53, 78, 91, 12];
    var smallest = A[0];

    for (var i = 1; i < A.length; i++) {
        if (A[i] < smallest) {
            smallest = A[i];
        }
    }

    showOutput("Smallest number " + smallest);
}

// Q10
function a1720q10() {
    var result = "";

    for (var i = 5; i <= 100; i += 5) {
        result += i + " ";
    }

    showOutput(result);
}
