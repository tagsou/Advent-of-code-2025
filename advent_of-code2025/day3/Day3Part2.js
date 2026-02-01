const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8');
const banks = input.split('\n')

function Part2(banks){
    let total = 0n;

    for(let bank of banks){
        let digits = bank.split('').map(Number);
        let startIndex = 0;
        let final12digits = '';

        for (let i = 0; i < 12; i++){
           let numbersNeeded = 11 - i;
           let endindex = digits.length - numbersNeeded;

           let window = digits.slice(startIndex, endindex);
           let MaxVal = Math.max(...window);
           
           let foundIdx = digits.indexOf(MaxVal, startIndex);

           final12digits += MaxVal;
           startIndex = foundIdx + 1;
        }
        total += BigInt(final12digits);
    }
    return total;
}

let total = Part2(banks);

console.log(total);