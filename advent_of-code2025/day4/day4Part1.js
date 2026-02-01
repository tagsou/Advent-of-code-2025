const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8');
const rows = input.split('\n');

const grid = rows.map(row => row.split(''));

function Part1(grid){
    let total = 0;

    for( let y = 0; y < grid.length; y++){
        for(let x = 0; x < grid[y].length; x++){

            if( grid[y][x] === '@'){
                let neighborCount = countNeighbors(grid, x, y);

                if (neighborCount < 4){
                    total ++;
                }
            }
        }
    }
    return total;

}


function countNeighbors(grid, x, y){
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

console.log("Total:", Part1(grid));