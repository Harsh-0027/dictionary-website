let word = document.getElementById("wordInput");
let result = document.getElementById("result");

button.addEventListener("click", function() {

    let word = input.value;
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    
});
// https://dictionaryapi.dev/ link