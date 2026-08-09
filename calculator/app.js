let arra = [];

function createElement(data) {
  const newDiv = document.createElement("div");
  newDiv.innerHTML = data.name;
  newDiv.addEventListener("click", () => data.callback(data.name));
  document.getElementById("buttons").appendChild(newDiv);
}

function assign(name) {
  if (typeof arra[arra.length - 1] === "number") {
    arra[arra.length - 1] = Number(String(arra[arra.length - 1]) + name);
  } else {
    arra.push(Number(name));
  }

  displayInput();
}

function sign(name) {
  if (
  arra[arra.length - 1] === "+" ||
  arra[arra.length - 1] === "-" ||
  arra[arra.length - 1] === "*" ||
  arra[arra.length - 1] === "/" ||
  arra[arra.length - 1] === "%" ||
  arra[arra.length - 1] === "^"
){
 return alert("Please enter a valid expression");

  }
  else{
  arra.push(name);}
  displayInput();
}

const number = [
  { name: "1", callback: assign },
  { name: "2", callback: assign },
  { name: "3", callback: assign },
  { name: "4", callback: assign },
  { name: "5", callback: assign },
  { name: "6", callback: assign },
  { name: "7", callback: assign },
  { name: "8", callback: assign },
  { name: "9", callback: assign },
  { name: "0", callback: assign },

  {
    name: "+",
    callback: function () {
      sign(this.name);
    },
  },
  {
    name: "-",
    callback: function () {
      sign(this.name);
    },
  },
  {
    name: "*",
    callback: function () {
      sign(this.name);
    },
  },
  {
    name: "%",
    callback: function () {
      sign(this.name);
    },
  },
  {
    name: "/",
    callback: function () {
      sign(this.name);
    },
  },
  {
    name:"^",
    callback: function () {
      sign(this.name);
    }
  },
  {
    name : "!",
    callback: function () {
      sign(this.name);
    }
  },
  {
    name: "=",
    callback: () => {
      if (typeof arra[arra.length - 1] !== "number") {
        alert("Please enter a valid expression");
        return;
      }
      else{
      displayResult();
    }},
  },
];

number.forEach((item) => {
  createElement(item);
});

function opperation(num1, num2, opperation) {
  switch (opperation) {
    case "+": {
      return num1 + num2;
    }
    case "-": {
      return num1 - num2;
    }
    case "*": {
      return num1 * num2;
    }
    case "%": {
      return num1 * (num2/100);
    }
    case "/": {
      if (num2 === 0) {
        return "Error: Division by zero";
      }
      else{
      return num1 / num2;}
    }
    case "=": {
      return result;
    }
    case "^":{
      return Math.pow(num1, num2);
    }
    case "!":{
      let factorial = 1;
      for (let i = 1; i <= num1; i++) {
        factorial *= i;
      }
      return factorial;
    }
  }
  }
  function calculate() {

  for (let i = 0; i < arra.length; i++) {
    if (arra[i] === "!") {
      let num = arra[i - 1];
      let answer = opperation(num, null, "!");
      arra.splice(i - 1, 2, answer);
      i--;
    }
  }

  for (let i = 0; i < arra.length; i++) {
    if (arra[i] === "^") {
      let num1 = arra[i - 1];
      let num2 = arra[i + 1];
      let answer = opperation(num1, num2, "^");

      arra.splice(i - 1, 3, answer);
      i--;
    }
  }

  for (let i = 0; i < arra.length; i++) {
    if (
      arra[i] === "*" ||
      arra[i] === "/" ||
      arra[i] === "%"
    ) {
      let num1 = arra[i - 1];
      let num2 = arra[i + 1];
      let answer = opperation(num1, num2, arra[i]);

      arra.splice(i - 1, 3, answer);
      i--;
    }
  }

  for (let i = 0; i < arra.length; i++) {
    if (
      arra[i] === "+" ||
      arra[i] === "-"
    ) {
      let num1 = arra[i - 1];
      let num2 = arra[i + 1];
      let answer = opperation(num1, num2, arra[i]);

      arra.splice(i - 1, 3, answer);
      i--;
    }
  }

  return arra[0];
}

function displayResult() {
  const results = document.getElementById("results");
  results.innerHTML = calculate();
}

function displayInput() {
  const display = document.getElementById("display");
  display.innerHTML = "";
  display.innerHTML = arra.join(" ");
}

const clearButton = document.getElementById("clear");
clearButton.addEventListener("click", () => {
  arra = [];
  displayInput();
  document.getElementById("results").innerHTML = "";
});

const backbutton = document.getElementById("x");
backbutton.addEventListener("click",() => {
  arra.pop();
  displayInput();

})

