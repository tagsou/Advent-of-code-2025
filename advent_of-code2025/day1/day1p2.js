const fs = require('fs')

const filePath = 'input.txt';
const fileContents = fs.readFileSync(filePath, 'utf8');

function password(fileContents) {
    let dialPosition = 50;
    let passwordCount = 0;
    
    const rotationsString = fileContents.trim().split("\n").filter(line => line.trim() !== '');
    
    for (const currentRotationString of rotationsString) {
        const direction = currentRotationString[0];
        const distance = parseInt(currentRotationString.slice(1));
        
        if (direction === 'R') {
            passwordCount += Math.floor((dialPosition + distance) / 100);
            dialPosition = (dialPosition + distance) % 100;
            
        } else { 
            
            let firstHit = dialPosition % 100;
            if (firstHit === 0) {
                firstHit = 100;
            }
            
            if (distance >= firstHit) {
                passwordCount += 1 + Math.floor((distance - firstHit) / 100);
            }
            
            dialPosition = ((dialPosition - distance) % 100 + 100) % 100;
        }
    }
    
    console.log(passwordCount);
    return passwordCount;
}

password(fileContents);