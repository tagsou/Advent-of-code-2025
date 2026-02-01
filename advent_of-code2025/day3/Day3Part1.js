const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8');
const banks = input.split('\n')



function Part1(banks){
    let total = 0;

    for (let bank of banks){
    let digits = bank.split('').map(Number);
    let maxpair = 0;

    for (let i = 0; i < digits.length; i++){
        for(let j = i + 1; j < digits.length; j++){
            let currentMax = digits[j] + (digits[i] * 10);
            if (currentMax > maxpair){
                maxpair = currentMax;
            }
        }  

    }
    total += maxpair
}
 return total;
}
    
const max = Part1(banks);
console.log(max);