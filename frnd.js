let result1 = document.getElementById("res");
let result2=document.getElementById("resu");

let score1 = document.getElementById("yous")
let score2 = document.getElementById("comps")
let yourscore=0;
let compscore=0;

let image1= document.getElementById("image1");
let image2= document.getElementById("image2");
let image3= document.getElementById("image3");

let image4= document.getElementById("image1.1");
let image5= document.getElementById("image2.1");
let image6= document.getElementById("image3.1");


var player1val=null;
var player2val=null;
function player1(){
    event.currentTarget.style.transform="scale(1)"
    event.currentTarget.style.boxShadow = "0px 0px 15px rgb(167, 90, 103)";
    event.currentTarget.style.pointerEvents="none"
    if(image1 != event.currentTarget){
        image1.style.opacity= "0.5";
        image1.style.pointerEvents="none"
    }
    if(image2 != event.currentTarget){
        image2.style.opacity= "0.5";
        image2.style.pointerEvents="none"
    }
    if(image3 != event.currentTarget){
        image3.style.opacity= "0.5";
        image3.style.pointerEvents="none"
    }
    console.log(event.currentTarget.getAttribute("value"))
    player1val = event.currentTarget.getAttribute("value")
    winner();
}


function player2(){
    event.currentTarget.style.transform="scale(1)"
    event.currentTarget.style.boxShadow = "0px 0px 15px rgb(167, 90, 103)";
     event.currentTarget.style.pointerEvents="none"
    if(image4 != event.currentTarget){
        image4.style.opacity= "0.5";
        image4.style.pointerEvents="none"
    }
    if(image5 != event.currentTarget){
        image5.style.opacity= "0.5";
        image5.style.pointerEvents="none"
    }
    if(image6 != event.currentTarget){
        image6.style.opacity= "0.5";
        image6.style.pointerEvents="none"
    }
    console.log(event.currentTarget.getAttribute("value"))
    player2val = event.currentTarget.getAttribute("value")
    winner()
}
function winner() {
    if(!player1val || !player2val) return; 
    if(player1val === player2val){
       result1.value="DRAW"
       result2.value="DRAW"
     score1.innerText=yourscore;
     score2.innerText=compscore;
let s1 = parseInt(score1.innerText) || 0; 
let s2 = parseInt(score2.innerText) || 0;


    }
    else if ((player1val==="scissors" && player2val==="paper")||(player1val === "rock"&& player2val ==="scissors")||(player1val==="paper"&&player2val==="rock")){
        result1.value="YOU WIN"
       result2.value="YOU LOSE"
       yourscore+=1;
     score1.innerText=yourscore
     score2.innerText=compscore
    }
    else{
        result1.value="YOU LOSE"
        result2.value="YOU WIN"
        compscore+=1;
        score2.innerText=compscore;
        score1.innerText=yourscore;
    }

    if(yourscore === compscore){
       document.getElementById("you").style.backgroundColor="lightgreen"
       document.getElementById("comp").style.backgroundColor="lightgreen"
       document.getElementById("you").style.color="brown"
       document.getElementById("comp").style.color="brown"
    }else if (yourscore > compscore){
        document.getElementById("you").style.backgroundColor="Green"
       document.getElementById("comp").style.backgroundColor="red"
      document.getElementById("you").style.color="white"
      document.getElementById("comp").style.color="white"
       
    } else{
        document.getElementById("you").style.backgroundColor="red"
       document.getElementById("comp").style.backgroundColor="green"
      document.getElementById("you").style.color="white"
      document.getElementById("comp").style.color="white"
    }

}

function reset(){
    window.location.reload()
}
function next(){
    player1val=null;
    player2val=null;
     result1.value = "";
    result2.value = "";
    image1.style.opacity= "1";
        image1.style.pointerEvents="auto"
        image1.style.boxShadow="none"
        
    image2.style.opacity= "1";
        image2.style.pointerEvents="auto"
        image2.style.boxShadow="none"

        image3.style.opacity= "1";
        image3.style.pointerEvents="auto"
        image3.style.boxShadow="none"
       
        image4.style.opacity= "1";
        image4.style.pointerEvents="auto"
        image4.style.boxShadow="none"

        image5.style.opacity= "1";
        image5.style.pointerEvents="auto"
        image5.style.boxShadow="none"

        image6.style.opacity= "1";
        image6.style.pointerEvents="auto"
        image6.style.boxShadow="none"
}