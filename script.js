// =====================================
// Rat In A Maze (All Possible Paths)
// Part 1
// =====================================

// HTML Elements

const mazeContainer = document.getElementById("maze");
const message = document.getElementById("message");
const pathsContainer = document.getElementById("paths");

// =====================================
// Sample Mazes
// =====================================

const mazes = [

    // Maze 1

    [
        [1,1,1,1,1],
        [1,0,1,0,1],
        [1,1,1,1,1],
        [0,1,0,1,0],
        [1,1,1,1,1]
    ],

    // Maze 2

    [
        [1,1,0,1,1],
        [0,1,0,1,0],
        [1,1,1,1,1],
        [1,0,0,1,1],
        [1,1,1,0,1]
    ],

    // Maze 3

    [
        [1,1,1,0,1],
        [1,0,1,1,1],
        [1,1,1,0,1],
        [0,1,0,1,1],
        [1,1,1,1,1]
    ]

];

// Current Maze

let maze = JSON.parse(JSON.stringify(mazes[0]));

// HTML Cell References

let cells = [];

// Store All Paths

let allPaths = [];

// Visited Array

let visited = [];

for(let i=0;i<5;i++){

    visited[i]=[];

    for(let j=0;j<5;j++){

        visited[i][j]=false;

    }

}

// =====================================
// Draw Maze
// =====================================

function drawMaze(){

    mazeContainer.innerHTML="";

    cells=[];

    for(let row=0;row<5;row++){

        cells[row]=[];

        for(let col=0;col<5;col++){

            const cell=document.createElement("div");

            cell.classList.add("cell");

            if(maze[row][col]===0){

                cell.classList.add("wall");

            }

            else{

                cell.classList.add("path");

            }

            // Start

            if(row===0 && col===0){

                cell.classList.remove("path");

                cell.classList.add("start");

                cell.innerHTML="S";

            }

            // Destination

            if(row===4 && col===4){

                cell.classList.remove("path");

                cell.classList.add("end");

                cell.innerHTML="E";

            }

            mazeContainer.appendChild(cell);

            cells[row][col]=cell;

        }

    }

}

// Draw first maze

drawMaze();

// =====================================
// Load Random Maze
// =====================================

document.getElementById("loadBtn").onclick=function(){

    const randomIndex=Math.floor(Math.random()*mazes.length);

    maze=JSON.parse(JSON.stringify(mazes[randomIndex]));

    drawMaze();

    pathsContainer.innerHTML="";

    message.innerHTML="Maze "+(randomIndex+1)+" Loaded";

};

// =====================================
// Clear
// =====================================

document.getElementById("clearBtn").onclick=function(){

    drawMaze();

    pathsContainer.innerHTML="";

    message.innerHTML="Ready";

};
// =====================================
// Directions
// =====================================

const rowMove = [1, 0, 0, -1];
const colMove = [0, -1, 1, 0];

const direction = ["D", "L", "R", "U"];

// =====================================
// Check Valid Cell
// =====================================

function isSafe(row, col){

    return (

        row >= 0 &&
        row < 5 &&
        col >= 0 &&
        col < 5 &&
        maze[row][col] === 1 &&
        visited[row][col] === false

    );

}

// =====================================
// Backtracking
// =====================================

function solveMaze(row, col, path){

    // Destination Reached

    if(row === 4 && col === 4){

        allPaths.push(path);

        return;

    }

    // Mark Visited

    visited[row][col] = true;

    // Explore 4 Directions

    for(let i=0;i<4;i++){

        const newRow = row + rowMove[i];

        const newCol = col + colMove[i];

        if(isSafe(newRow,newCol)){

            solveMaze(

                newRow,

                newCol,

                path + direction[i]

            );

        }

    }

    // Backtrack

    visited[row][col] = false;

}

// =====================================
// Reset Visited
// =====================================

function resetVisited(){

    for(let i=0;i<5;i++){

        for(let j=0;j<5;j++){

            visited[i][j] = false;

        }

    }

}
// =====================================
// Solve Button
// =====================================

document.getElementById("solveBtn").onclick = function(){

    // Reset Previous Results

    allPaths = [];

    pathsContainer.innerHTML = "";

    resetVisited();

    // Check if Start or End is Blocked

    if(maze[0][0] === 0){

        message.innerHTML = "Start Cell is Blocked!";

        return;

    }

    if(maze[4][4] === 0){

        message.innerHTML = "Destination is Blocked!";

        return;

    }

    // Run Backtracking

    solveMaze(0,0,"");

    // No Solution

    if(allPaths.length === 0){

        message.innerHTML = "No Path Exists";

        return;

    }

    // Sort Paths Alphabetically

    allPaths.sort();

    message.innerHTML =
        "Total Paths Found : " + allPaths.length;

    // Display Paths

    for(let i=0;i<allPaths.length;i++){

        const div = document.createElement("div");

        div.classList.add("pathItem");

        div.innerHTML =
            "<b>Path " + (i+1) + " :</b> " + allPaths[i];

        pathsContainer.appendChild(div);

    }
// =====================================
// Shortest Path(s)
// =====================================

// Find Minimum Length

let minLength = allPaths[0].length;

for(let i=1;i<allPaths.length;i++){

    if(allPaths[i].length < minLength){

        minLength = allPaths[i].length;

    }

}


// Add Heading

const heading = document.createElement("h3");

heading.innerHTML =
"Shortest Path(s) (" + minLength + " moves)";

heading.style.marginTop = "20px";

pathsContainer.appendChild(heading);


// Display Every Shortest Path

let count = 1;

for(let i=0;i<allPaths.length;i++){

    if(allPaths[i].length === minLength){

        const div = document.createElement("div");

        div.classList.add("pathItem");

        div.style.background = "#d4edda";

        div.style.fontWeight = "bold";

        div.innerHTML =
        "<b>Shortest " + count + " :</b> " + allPaths[i];

        pathsContainer.appendChild(div);

        count++;

    }

}
};