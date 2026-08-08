let arra = [];

function createElement(data) {
  const newDiv = document.createElement("div");
  newDiv.innerHTML = data.name;
  newDiv.addEventListener("click", () => data.callback(data.name));
  document.getElementById("buttons").appendChild(newDiv);
}

function assign(name) {
  arra.push(Number(name));
  displayInput();
}

function sign(name) {
  arra.push(name);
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
    name: "=",
    callback: () => {
      displayResult();
    },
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
      return num1 % num2;
    }
    case "=": {
      return result;
    }
  }
}

function displayResult() {
  const results = document.getElementById("results");
  results.innerHTML = opperation(arra[0], arra[2], arra[1]);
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

