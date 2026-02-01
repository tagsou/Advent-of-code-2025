const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8');

const [Rangeschunk, IDchunk] = input.split('\n\n'); 
const Ranges = Rangeschunk.split('\n');
const IDs = IDchunk.split('\n').map(Number);

const parsed = Ranges.map(r =>{
    const [start, end] = r.split('-').map(Number);
    return {start, end};
}).sort((a, b) => a.start - b.start);

const Merged = [];
if(parsed.length > 0){
    let current = parsed[0];
    for(let i = 1; i < parsed.length; i++){
        let next = parsed[i];
        if(next.start <= current.end){
            current.end = Math.max(current.end, next.end);
        } else {
            Merged.push(current);
            current = next;
        }
    }
    Merged.push(current);
}

function part1(){
    let FreshCount = 0;

    for(let id of IDs){

        for (let ranges of Merged){
            if(id >= ranges.start && id <= ranges.end){
                FreshCount++;
                break;
            }
        }
        
    }
    return FreshCount;
}


total = part1(Merged, IDs);
console.log(total);