let randomNumber = Math.floor(Math.random() * 20) + 1;

let score = 20;

let input = document.querySelector("#sugestnumber");
console.log(input);
let userNumber = parseInt(input.value);

let check = document.querySelector(".check");
console.log(check);


let play = document.querySelector(".playagain");
let rules=document.querySelector("#rules");
let RulesDiv=document.querySelector("#hideDiv");
let playingSection=document.querySelector(".playing");

rules.addEventListener("click" , ()=>{

  RulesDiv.classList.toggle("hidediv");
  playingSection.classList.toggle("wholeSection")
})


let playAgain = () => {
  randomNumber = Math.floor(Math.random() * 20) + 1; // reset random number
  score = 20; // reset score
  input.value = ""; // clear input
  document.querySelector("#result").innerText = "";
  document.querySelector("#result").style.backgroundColor = "blue";
  document.querySelector("#whereI").innerText = "";
  document.querySelector("#scores").innerText = "Score : " + score;
  document.querySelector("#numberGame").style.backgroundColor = "white";
  // document.querySelector("#result").style.backgroundColor = "white";
};

play.addEventListener("click", playAgain);


// play.addEventListener("click",playAgain); 



check.addEventListener("click", () => {
  let userNumber = parseInt(input.value);
  if (userNumber == randomNumber) {
    document.querySelector("#result").innerText = "🎉 correct number ";
    document.querySelector("#result").style.backgroundColor = "yellowgreen";
    document.querySelector("#numberGame").style.backgroundColor = "red";
  } else {
    document.querySelector("#result").innerText = "❌ wrong number number";
    // document.querySelector("#result").style.backgroundColor="cornsilk";
    document.querySelector("#numberGame").style.backgroundColor = "cornsilk";
  }

  // let userNumbers = parseInt(input.value);
  let message;
  if (userNumber> randomNumber) {
    message = "you suggest high number";
  } else if (userNumber < randomNumber) {
    message = "you suggest low number";
  } else {
    message = "";
  }


  document.querySelector("#whereI").innerText = message;

  let name = document.querySelector("#try");
  let sco = document.querySelector("#scores");

  if (userNumber == randomNumber) {
    sco.innerText = `score is ${score}`;
  } else {
    score -= 5;
    sco.innerText = `scor is ${score}`;
  }

  if (score < 5) {
    sco.innerText = `score is 0 so you loss tge game`;
    document.querySelector("#result").innerText = `Stop Sugestion Random Number Was ${randomNumber} `;
    document.querySelector("#numberGame").style.backgroundColor = "cornsilk";
    document.querySelector("#result").style.backgroundColor = "cornsilk";
  } else {
  }
});




