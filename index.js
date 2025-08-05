function count() {
    let input = document.getElementById("textinput").value
    const totalCharsWithSpaces = input.length;
    let rspace = input.trim().replace(/\s+/g, "").length;

    const wordsArray = input.split(/\s+/).filter(word => word !== "");
    const totalWords = wordsArray.length;

    
    document.getElementById("result").innerHTML = `
       <strong>  Total Characters (with spaces):   ${totalCharsWithSpaces} <br>
        Total Characters (without spaces):   ${rspace} <br>
    Total Words:   ${totalWords} <br>
   </strong>`;
}
