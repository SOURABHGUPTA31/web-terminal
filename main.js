const input= document.getElementById("commandInput");
const output=document.querySelector(".output");

input.addEventListener("keydown", async function (event){
    if(event.key === "Enter"){
        const command = input.value ;
        const line=document.createElement("div");
        line.textContent = ">" + command;
        output.appendChild(line);
       
        const result = await runCommand(command);
        if (result){
             const outputLine = document.createElement("div");
             outputLine.textContent = result;
             output.appendChild(outputLine);
        }

        input.value="";
    }
});

const commands = {
    help: () => "Available commands: help, date, time, clear, hello, about, joke, quote",
    date: () => new Date().toDateString(),
    time: () => new Date().toLocaleTimeString(),
    hello: () => "👋 Hello Sourabh! Welcome back.",
    about: () => "ℹ️ This is a web terminal project made with HTML, CSS, and JS.",
    joke: async () => {
   const res = await fetch("https://official-joke-api.appspot.com/random_joke");
   const data = await res.json();
   return `😂 ${data.setup} — ${data.punchline}`;
    },
    quote: () => "💡 The best way to predict the future is to invent it.",
    clear: () => {
    while (output.firstChild) {
    output.removeChild(output.firstChild);
     }
    return "";
    }


};

async function runCommand(command){
    if (commands[command]) {
        return await commands[command]();
    } else {
        return "command not found " + command; 
    }

}