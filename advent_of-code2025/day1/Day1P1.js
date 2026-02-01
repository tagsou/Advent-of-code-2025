
const fs = require('fs')

const filePath = 'input.txt';
const fileContents = fs.readFileSync(filePath, 'utf8');

function password(fileContents){
let dialPosition = 50
let Password = 0;

const rotationsString = fileContents.split("\n");
for (const currentRotationString of rotationsString){
    const directions = currentRotationString[0];
    const distance  = parseInt(currentRotationString.slice(1));

    if ( directions === 'R'){
        dialPosition = ( dialPosition + distance) % 100;
    } else if( directions === 'L'){
        dialPosition = (( dialPosition - distance) % 100 + 100) % 100
    }
    if (dialPosition == 0){
        Password++;
    }
}
 console.log(Password);
}

password(fileContents);