// Q1: Current Date & Time
function showDateTime() {
    var currentDate = new Date();
    var outputDiv = document.getElementById("q1-output");
    outputDiv.style.display = "inline-block";
    outputDiv.innerHTML = currentDate.toString();
}

// Q2: Current Month in Words
function alertMonth() {
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var d = new Date();
    alert("Current month: " + months[d.getMonth()]);
}

// Q3: First 3 Letters of Day
function alertDay() {
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var d = new Date();
    alert("Today is " + days[d.getDay()]);
}

// Q4: Weekend Check (Fun day)
function checkFunDay() {
    var d = new Date();
    var currentDay = d.getDay();
    if (currentDay === 0 || currentDay === 6) {
        alert("It's Fun day");
    } else {
        alert("It's a working day");
    }
}

// Q5: Month Part Check
function checkMonthPart() {
    var d = new Date();
    if (d.getDate() < 16) {
        alert("First fifteen days of the month");
    } else {
        alert("Last days of the month");
    }
}

// Q6: Minutes since Jan 1, 1970
function showMinutesSinceEpoch() {
    currentDateObj = new Date(); // Undeclared variable as per assignment requirement
    var ms = currentDateObj.getTime();
    var mins = ms / (1000 * 60);
    
    var outputDiv = document.getElementById("q6-output");
    outputDiv.style.display = "inline-block";
    outputDiv.innerHTML = "Current Date: " + currentDateObj + "<br>" +
                          "Elapsed milliseconds since January 1, 1970: " + ms + "<br>" +
                          "Elapsed minutes since January 1, 1970: " + mins;
}

// Q7: AM or PM Alert
function alertAmPm() {
    var d = new Date();
    if (d.getHours() < 12) {
        alert("Its AM");
    } else {
        alert("its PM");
    }
}

// Q8: Last day of 2020
function showLaterDate() {
    var laterDate = new Date(2020, 11, 31, 0, 0, 0);
    var outputDiv = document.getElementById("q8-output");
    outputDiv.style.display = "inline-block";
    outputDiv.innerHTML = "Later date: " + laterDate.toString();
}

// Q9: Days since Ramadan 2015
function daysSinceRamadan() {
    var ramadan = new Date(2015, 5, 18);
    var today = new Date();
    var diff = today.getTime() - ramadan.getTime();
    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    alert(days + " days have passed since 1st Ramadan, 2015");
}

// Q10: Seconds since beginning of 2015
function secondsSince2015() {
    var refDate = new Date();
    var start2015 = new Date(2015, 0, 1, 0, 0, 0);
    var diffSecs = Math.floor((refDate.getTime() - start2015.getTime()) / 1000);
    
    var outputDiv = document.getElementById("q10-output");
    outputDiv.style.display = "inline-block";
    outputDiv.innerHTML = "On reference date " + refDate + ",<br>" + diffSecs + " seconds had passed since beginning of 2015";
}

// Q11: Reset hour ahead
function hourAheadReset() {
    var currentDate = new Date();
    var anHourAgo = new Date(currentDate.getTime());
    anHourAgo.setHours(currentDate.getHours() - 1);
    
    var outputDiv = document.getElementById("q11-output");
    outputDiv.style.display = "inline-block";
    outputDiv.innerHTML = "current date: " + currentDate + "<br>1 hour ago, it was " + anHourAgo;
}

// Q12: 100 years back
function reset100YearsBack() {
    var currentDate = new Date();
    var pastDate = new Date();
    pastDate.setFullYear(currentDate.getFullYear() - 100);
    alert("current date: " + currentDate + "\n100 years back, it was " + pastDate);
}

// Q13: Calculate Birth Year
function calculateBirthYear() {
    var age = prompt("Please enter your age:");
    if (age) {
        var birthYear = new Date().getFullYear() - parseInt(age);
        var outputDiv = document.getElementById("q13-output");
        outputDiv.style.display = "inline-block";
        outputDiv.innerHTML = "Your age is " + age + "<br>Your birth year is " + birthYear;
    }
}

// Q14: K-Electric Bill
function generateKElectricBill() {
    var customerName = "K-Electric User";
    var currentMonth = "February";
    var units = 410;
    var charges = 16;
    var surcharge = 350;
    
    var netAmount = (units * charges).toFixed(2);
    var grossAmount = (parseFloat(netAmount) + surcharge).toFixed(2);
    
    var outputDiv = document.getElementById("q14-output");
    outputDiv.innerHTML = `
        <div class="bill-card">
            <h2>K-Electric Bill</h2>
            <p>Customer Name: <span class="bill-bold">${customerName}</span></p>
            <p>Month: <span class="bill-bold">${currentMonth}</span></p>
            <p>Number of units: <span class="bill-bold">${units}</span></p>
            <p>Charges per unit: <span class="bill-bold">${charges}</span></p>
            <br>
            <p>Net Amount Payable (within Due Date): <span class="bill-bold">${netAmount}</span></p>
            <p>Late payment surcharge: <span class="bill-bold">${surcharge}</span></p>
            <p>Gross Amount Payable (after Due Date): <span class="bill-bold">${grossAmount}</span></p>
        </div>
    `;
}