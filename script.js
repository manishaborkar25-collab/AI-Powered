const  textArea = document.getElementById("text");
const ask = document.getElementById("ask");
const finder =document.getElementById("finder");

const quick = document.getElementById("quick");
const idea = document.getElementById("idea");

const para = document.getElementById("para");
      
const count = document.getElementById("count");

const buttons = [ask, finder, quick, idea];

const allButtons = [...buttons];

    para.innerText = "Your AI-generated answer will appear here.";
    
    para.style.textAlign="center";

function toggleButtons(status){
    allButtons.forEach((button)=>{
    button.disabled = status;
    });
}

 async function getGeminiResponse(prompt) {

    toggleButtons(true);
    
    para.innerText = "Loading....";
 
   try{ const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",{

        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "X-goog-api-key": API_KEY 
        },
        body:JSON.stringify({
         
            contents:[{

                parts:[{

                    text:prompt
                }]
            }]
        })
    })
    
    const data = await response.json();

    if(!response.ok){
        toggleButtons(false); ;

        para.innerText = data.error.message;
        return;
    }
    

    const{ candidates } = data;

    if(candidates && candidates.length > 0){

    const { content} = candidates[0];
    const {parts} = content;
    const {text}= parts[0];
     para.innerText = text;

   }
   else{
    para.innerText = "No response found";
    }
    
  
    toggleButtons(false);
    
    }
 catch(error){

    toggleButtons(false);
    para.innerText = "Network error occurred";
   }
 };


 ask.addEventListener("click",()=>{
    
        if(textArea.value.trim() === ""){
        alert("Please enter some text");
        return;
    }
   
    const prompt = `Answer this question in 1 or 2 short sentences: ${textArea.value}`;
    getGeminiResponse(prompt);

 });

 finder.addEventListener("click",()=>{

    if(textArea.value.trim() === ""){
        alert("Please enter some text");
        return;
    }
    const prompt = `Define this term in simple words in 1 sentence: ${textArea.value}`;

    getGeminiResponse(prompt);
 });

 quick.addEventListener("click",()=>{

    if(textArea.value.trim() === ""){
        alert("Please enter some text");
        return;
    }

    const prompt = `Summarize this text in 2 short sentences: ${textArea.value}`;

    getGeminiResponse(prompt);
 });

 idea.addEventListener("click",()=>{
   
    if(textArea.value.trim() === ""){
         alert("Please enter some text");
        return;
    }

const prompt = `Give exactly 5 short ideas, each on a new line, about: ${textArea.value}`;

    getGeminiResponse(prompt);
 });

 textArea.addEventListener("input",()=>{
    const words = textArea.value
    .trim()
    .split(/\s+/)
    .filter((word)=> word!== "");
    count.innerText = `${textArea.value.length} characters | ${words.length} words`;
 });










