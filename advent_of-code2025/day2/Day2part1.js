const fs = require('fs')

const filePath = 'input.txt';
const input = fs.readFileSync(filePath, 'utf8');

const ranges = input.split(',').map(range => {
    const [start, end] = range.split('-').map(Number);
    return {start, end};
});
//console.log(ranges);

function findinvalid(ranges){
    let total = 0;

    for (const range of ranges){
        const start = range.start;
        const end = range.end;
        for (let num = start; num <= end; num++){
            if(isInvalid(num)){
                total += num;
            }
        }
    }
    return total;
}

function isInvalid(num){
    const str = num.toString();
    if(str.length % 2 !== 0) return false;

    const half = str.length / 2;
    const FirstHalf = str.substring(0, half);
    const otherhalf = str.substring(half);

    if( FirstHalf == otherhalf){
        return true;
    } else{
        return false;
    }
}


const result = findinvalid(ranges);
console.log(result);