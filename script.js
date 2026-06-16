const byline = document.getElementById('byline');   // Find the H2
const bylineText = byline.innerHTML;                    // Get the content of the H2
const bylineArr = bylineText.split('');  
console.log(bylineArr);
console.log(bylineArr.length);
console.log(bylineText);

byline.innerHTML = '';    

console.log(byline.innerHTML);

var span; 
var letter;

for(i=0; i < bylineArr.length; i++){
    span = document.createElement('span');        // Create a <span> element
    letter = document.createTextNode(bylineArr[i]);  // Create a text node with the current letter
    span.appendChild(letter);                     // Append the letter to the span
    byline.appendChild(span);                     // Append the span to the H2
}