const choices = document.querySelectorAll(".image1");
let resu = document.getElementById("result")
let yours = document.getElementById("yours")
let comps = document.getElementById("comps")
let userchoice;
let computerchoice;

let yourchoice= 0
let compchoice= 0

choices.forEach(choice => {
  choice.addEventListener("click", () => {

    userchoice = Number(choice.dataset.value);

    choices.forEach(c => {
      if (c !== choice) c.classList.add("pointer");
      else c.classList.add("point");
    });

    computerselect();
  });
});

function computerselect(){
  let i = Math.floor(Math.random() * choices.length);
  let compu = choices[i];

  computerchoice = Number(compu.dataset.value);
  compu.classList.add("computer");

  result();
}

function result(){
  if(userchoice === computerchoice){
    resu.textContent="DRAW"
  }
  else if (
    (userchoice === 1 && computerchoice === 3) ||
    (userchoice === 2 && computerchoice === 1) ||
    (userchoice === 3 && computerchoice === 2)
  ){
    resu.textContent="YOU WIN"
    yourchoice++
    yours.textContent=yourchoice
  }
  else{
    resu.textContent="COMPUTER WIN"
    compchoice++
    comps.textContent=compchoice
  }
}

function next(){
  choices.forEach(c => {
    c.classList.remove("pointer", "point", "computer");
  });
  resu.textContent="RESULT"
  resu.classList.add("result")
}

function reset(){
  window.location.reload();
}
