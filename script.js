var byline = document.getElementById('byline');   // Find the H2
bylineText = byline.innerHTML;                    // Get the content of the H2
bylineArr = bylineText.split('');  
console.log(bylineArr);
console.log(bylineArr.length);
console.log(bylineText);

byline.innerHTML = '';    

console.log(byline.innerHTML);