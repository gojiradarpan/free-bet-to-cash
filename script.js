var names = {
  2: ["Team A", "Team B"],
  3: ["Outcome A", "Outcome B", "Outcome C"],
  4: ["Outcome A", "Outcome B", "Outcome C", "Outcome D"]
};

var examples = {
  2: ["5", "1.187"],
  3: ["5", "4", "1.688"],
  4: ["5", "4", "4", "2.92"]
};

var count = 2;
var freeChoice = "auto";

function setOutcomes(n) {
  count = n;
  freeChoice = "auto";

  var tabs = document.querySelectorAll("#outcomeTabs .tab");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle("active", i === n - 2);
  }

  var freeHtml = '<button class="tab active" onclick="setFree(\'auto\')">Highest odds</button>';
  for (var i = 0; i < n; i++) {
    freeHtml += '<button class="tab" onclick="setFree(' + i + ')">' + names[n][i] + '</button>';
  }
  document.getElementById("freeTabs").innerHTML = freeHtml;

  var html = "";
  for (var i = 0; i < n; i++) {
    html += '<div class="field">' +
            '<label for="odds' + i + '">Odds for ' + names[n][i] + '</label>' +
            '<input type="text" inputmode="decimal" id="odds' + i + '" placeholder="e.g. ' + examples[n][i] + '" oninput="calculate()">' +
            '</div>';
  }
  document.getElementById("inputs").innerHTML = html;
  calculate();
}

function conversion(odds, freeIndex) {
  var sum = 0;
  for (var i = 0; i < odds.length; i++) {
    if (i !== freeIndex) {
      sum += 1 / odds[i];
    }
  }
  return (odds[freeIndex] - 1) * (1 - sum);
}

// Reads a number from a text box. A comma works too: 2,50 = 2.50
function readNumber(id) {
  var text = document.getElementById(id).value.trim().replace(",", ".");
  return text === "" ? NaN : Number(text);
}

function calculate() {
  var percent = document.getElementById("percent");
  var note = document.getElementById("note");

  var odds = [];
  for (var i = 0; i < count; i++) {
    var value = readNumber("odds" + i);
    if (!(value > 1)) {
      percent.textContent = "0.00%";
      note.textContent = "Enter all odds (above 1)";
      showBreakdown([], -1);
      return;
    }
    odds.push(value);
  }

  var freeIndex = 0;
  if (freeChoice === "auto") {
    for (var i = 1; i < count; i++) {
      if (odds[i] > odds[freeIndex]) {
        freeIndex = i;
      }
    }
  } else {
    freeIndex = freeChoice;
  }

  var result = conversion(odds, freeIndex);
  percent.textContent = (result * 100).toFixed(2) + "%";

  if (result <= 0) {
    note.textContent = "Free bet on " + names[count][freeIndex] + " loses money";
  } else {
    note.textContent = "Free bet on " + names[count][freeIndex];
  }

  showBreakdown(odds, freeIndex);
}

function money(amount) {
  if (amount < 0) {
    return "-€" + (-amount).toFixed(2);
  }
  return "€" + amount.toFixed(2);
}

function showBreakdown(odds, freeIndex) {
  var box = document.getElementById("breakdown");
  var freeBet = readNumber("freeBet");

  if (!(freeBet > 0) || freeIndex < 0) {
    box.innerHTML = '<div class="line"><span>Enter a free bet amount and all odds to see your bets.</span></div>';
    return;
  }

  var win = freeBet * (odds[freeIndex] - 1);
  var total = 0;
  var html = '<div class="line"><span>Free bet on ' + names[count][freeIndex] + ' @ ' + odds[freeIndex] + '</span><strong>' + money(freeBet) + '</strong></div>';

  for (var i = 0; i < odds.length; i++) {
    if (i !== freeIndex) {
      var stake = win / odds[i];
      total += stake;
      html += '<div class="line"><span>Your money on ' + names[count][i] + ' @ ' + odds[i] + '</span><strong>' + money(stake) + '</strong></div>';
    }
  }

  html += '<div class="line"><span>Total of your own money</span><strong>' + money(total) + '</strong></div>';
  html += '<div class="line profit"><span>Guaranteed profit, whoever wins</span><strong>' + money(win - total) + '</strong></div>';
  box.innerHTML = html;
}

function setFree(choice) {
  freeChoice = choice;
  var buttons = document.querySelectorAll("#freeTabs .tab");
  for (var i = 0; i < buttons.length; i++) {
    var isActive = (choice === "auto") ? i === 0 : i === choice + 1;
    buttons[i].classList.toggle("active", isActive);
  }
  calculate();
}

setOutcomes(2);
