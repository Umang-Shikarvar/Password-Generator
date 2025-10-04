let len=10;
let password="password";
let checkCount=0;

const slider=document.querySelector(".slider");
const displayLen=document.querySelector("#password-length");

const lowerCaseCheck=document.querySelector("#lowercase");
const upperCaseCheck=document.querySelector("#uppercase");
const numberCheck=document.querySelector("#numbers");
const symbolCheck=document.querySelector("#symbols");
const allCheckBoxes=document.querySelectorAll("input[type=checkbox]");

const copyButton=document.querySelector("#copy-button");
const copiedMessage=document.querySelector(".copied-message");

const genPasswordButton=document.querySelector("#generate-button");
const displayPassword=document.querySelector(".display-text");

function getRandomInt(min,max)
{
    return Math.floor(Math.random()*(max-min))+min;
}

function getRandomLowerChar()
{
    const randInt=getRandomInt(97,123);
    return String.fromCharCode(randInt);
}

function getRandomUpperChar()
{
    const randInt=getRandomInt(65,91);
    return String.fromCharCode(randInt);
}

function getRandomNumber()
{
    const randInt=getRandomInt(48,58);
    return String.fromCharCode(randInt);
}

function getRandomSymbol()
{
    const symbols="!@#$%^&*(){}[]=<>/,.";
    const randInt=getRandomInt(0,symbols.length);
    return symbols.charAt(randInt);
}

function sliderDisplay()
{
    len=parseInt(slider.value);
    displayLen.innerText=len;
    const min = slider.min;
    const max = slider.max;
    slider.style.backgroundSize = ( (len - min)*100/(max - min)) + "% 100%"
}

async function copyPassword()
{
    try{
        await navigator.clipboard.writeText(password);
        copiedMessage.innerText="Copied";
    }
    catch(e)
    {
        copiedMessage.innerText="Failed";
    }
    copiedMessage.classList.add("active");
    setTimeout(() => {
        copiedMessage.classList.remove("active");
    }, 2000);
}

function checked(checkbox)
{
    if(checkbox.checked)
    {
        checkCount++;
    }
    else
    {
        checkCount--;
    }
}

function generatePassword()
{
    if(len<checkCount)
    {
        alert("Password must be of atleast length "+checkCount+" for these constraints!");
        return;
    }
    password="";
    let funcArray = [];
    if(lowerCaseCheck.checked)
    {
        funcArray.push(getRandomLowerChar);
    }
    if(upperCaseCheck.checked)
    {
        funcArray.push(getRandomUpperChar);
    }
    if(numberCheck.checked)
    {
        funcArray.push(getRandomNumber);
    }
    if(symbolCheck.checked)
    {
        funcArray.push(getRandomSymbol);
    }

    for(let i=0;i<funcArray.length;i++)
    {
        password+=funcArray[i]();
    }
    
    for(let i=0;i<(len-checkCount);i++)
    {
        let randIndex=getRandomInt(0,funcArray.length);
        password+=funcArray[randIndex]();
    }
    shuffle();
    display();
    return;
}

function shuffle()
{
    // Fisher-Yates Shuffle
    let arr=password.split("");
    for(let i=arr.length-1;i>0;i--)
    {
        let j=getRandomInt(0,i+1);
        // swap
        let temp=arr[i];
        arr[i]=arr[j];
        arr[j]=temp;
    }
    password=arr.join("");
    return;
}

function display()
{
    displayPassword.value=password;
    return;
}

sliderDisplay();
slider.addEventListener("input",sliderDisplay);
copyButton.addEventListener("click",copyPassword);
allCheckBoxes.forEach((checkbox)=>{
    checkbox.addEventListener('change',() => checked(checkbox));
});
genPasswordButton.addEventListener("click",generatePassword);