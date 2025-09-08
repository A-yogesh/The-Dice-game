
var myaudio=document.getElementById("myaudio");  
var diceButton1= document.querySelector(".dice1");
var diceButton2= document.querySelector(".dice2");
var heading= document.querySelector("h1");
var value1 = document.querySelector("#d1");
var value2 = document.querySelector("#d2");

diceButton1.addEventListener("click",changeImage1);
diceButton2.addEventListener("click",changeImage2);
var num1= 4;
var num2= 1;
function changeImage1()
{
    var  num= Math.floor(Math.random()*(6 - 1 + 1)) + 1;
    
        if(num== 1){
            diceButton1.firstChild.setAttribute("src","./images/dice1.png");
            value1.innerHTML="1";
        }
        else if(num==2)
        {
             diceButton1.firstChild.setAttribute("src","./images/dice2.png");
             value1.innerHTML="2";
        }
        else if(num==3)
        {
             diceButton1.firstChild.setAttribute("src","./images/dice3.png");
             value1.innerHTML="3";
        }
        else if(num==4)
        {
             diceButton1.firstChild.setAttribute("src","./images/dice4.png");
             value1.innerHTML="4";
        }
        else if(num==5)
        {
             diceButton1.firstChild.setAttribute("src","./images/dice5.png");
             value1.innerHTML="5";
        }
        else if(num==6)
        {
             diceButton1.firstChild.setAttribute("src","./images/dice6.png");
              value1.innerHTML="6";
        }
        num1= num;
        if(num1>num2)
            {
                heading.innerHTML="Player 1 wins🚩!";
            }
            else if(num2>num1)
            {
                heading.innerHTML="Player 2 wins!🚩!";
            }
             else{
                heading.innerHTML="Draw!";
            }
            myaudio.play();
}

function changeImage2()
{
    var  num= Math.floor(Math.random()*(6 - 1 + 1)) + 1;
    
        if(num== 1){
            diceButton2.firstChild.setAttribute("src","./images/dice1.png");
            value2.innerHTML="1";
        }
        else if(num==2)
        {
             diceButton2.firstChild.setAttribute("src","./images/dice2.png");
             value2.innerHTML="2";
        }
        else if(num==3)
        {
             diceButton2.firstChild.setAttribute("src","./images/dice3.png");
             value2.innerHTML="3";
        }
        else if(num==4)
        {
             diceButton2.firstChild.setAttribute("src","./images/dice4.png");
             value2.innerHTML="4";
        }
        else if(num==5)
        {
             diceButton2.firstChild.setAttribute("src","./images/dice5.png");
             value2.innerHTML="5";
        }
        else if(num==6)
        {
             diceButton2.firstChild.setAttribute("src","./images/dice6.png");
              value2.innerHTML="6";
        }
        num2= num;
        if(num1>num2)
            {
                heading.innerHTML="Player 1 wins🚩!";
            }
            else if(num2>num1)
            {
                heading.innerHTML="Player 2 wins!🚩!";
            }
            else{
                heading.innerHTML="Draw!";
            }
            myaudio.play();
}







