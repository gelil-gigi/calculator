const arra = [];


function createElement(data) {
  const newDiv = document.createElement("div");
  newDiv.innerHTML = data.name;
  newDiv.addEventListener("click", data.callback);
  result.appendChild(newDiv);
}
function ass() {
   const input = this.name;
  arra.push(Number(this.name))
}
function sign(){
    const input = this.name;
  arra.push(this.name)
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
      opp(arra[0], arra[2], arra[1]);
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
  }
}
