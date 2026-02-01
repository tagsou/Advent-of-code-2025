const fs = require('fs')
const filePath = 'input.txt';
const input = fs.readFileSync(filePath, 'utf8');

const rows = input.split('\n');

const grid = rows.map(row => row.split(''));
console.log(grid);

function Part2(){
    let totalRemoved = 0;
    let changed = true;

    while(changed){
        changed = false;
        let toremove = [];

        for (let y = 0; y < grid.length; y++){
            for (let x = 0; x < grid[0].length; x++){

                if(grid[y][x] === '@'){
                    if(countNeighbors(grid, y, x) < 4){
                        toremove.push({r:y, c:x});
                    }
                }
            }
        }

        if (toremove.length > 0){
            changed = true;
            for(let pos of toremove){
                if(grid[pos.r][pos.c] === '@'){
                    grid[pos.r][pos.c] = '.';
                    totalRemoved ++;
                }
            }
        }
  
    }

 return totalRemoved;
}



function countNeighbors(grid, y, x){
    let count = 0;

    for (let dy = -1; dy <= 1; dy++){

        for ( let dx = -1; dx <= 1; dx++){
            if (dx === 0 && dy === 0) continue;

            let neighborY = dy + y;
            let neighborX = dx + x;
            
            if(neighborX >= 0 && neighborX < grid[0].length &&
                neighborY >= 0 && neighborY < grid.length
            ){

                if (grid[neighborY][neighborX] === '@'){
                    count++;
                }


            }

        }
        

    }
    return count;


}

console.log("total removed:", Part2(grid));