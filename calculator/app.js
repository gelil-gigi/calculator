const arra = [];


function createElement(data) {
  const newDiv = document.createElement("div");
  newDiv.innerHTML = data.name;
  newDiv.addEventListener("click", data.callback);
 document.getElementById("buttons").appendChild(newDiv);
}
function ass() {
   const input = this.name;
  arra.push(Number(this.name))
  displayInput();
}
function sign(){
    const input = this.name;
  arra.push(this.name)
  displayInput();
  }
const number = [
  { name: "1",
    callback: ass },
  { name: "2", 
    callback: ass },
  { name: "3", 
    callback: ass },
  { name: "4", 
    callback: ass },
  { name: "5", 
    callback: ass },
  { name: "6", 
    callback: ass },
  { name: "7",
   callback: ass },
  { name: "8", 
    callback: ass },
  { name: "9",
     callback: ass },
  { name: "0", 
    callback: ass },

  { name: "+",
     callback: sign },
  { name: "-",
     callback: sign },
  { name: "*",
     callback: sign },
  { name: "%",
     callback: sign },

  { name: "=",
    callback: () => {
      displayResult();
    },
  },
];
number.forEach((item) => {
  createElement(item);
});

function opp(num1, num2, opperation) {
  switch (opperation) {
    case "+":{
      return num1 + num2;
      break;}
      case "-":{
        return num1 - num2;
        break;
      }
      case "*":{
        return num1 * num2;
        break;
      }
      case "%":{
        return num1 % num2;
        break;
      }
      case"=":{
        return result;
        break;
      }
  }
}

function displayResult(){
  const results = document.getElementById('results');
  results.innerHTML = opp(arra[0], arra[2], arra[1]);
}

function displayInput(){
  const display = document.getElementById('display');
  display.innerHTML = arra.join(' ');
}

function clearInput(){
  const clearButton = document.getElementById('clear');
  clearButton.addEventListener('click', () => {
    arra.length = 0;
    displayInput();
     document.getElementById("results").innerHTML = "";
  });}


clearInput();