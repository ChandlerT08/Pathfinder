// Initialize variables
let gridLength = Number(document.getElementById("lengthInput").value);
let height = Number(document.getElementById("heightInput").value);
let startPosX = Number(document.getElementById("startPosX").value);
let startPosY = Number(document.getElementById("startPosY").value);
let goalPosX = Number(document.getElementById("goalPosX").value);
let goalPosY = Number(document.getElementById("goalPosY").value);

document.getElementById("ui").addEventListener("change", function(){
    Number(gridLength = document.getElementById("lengthInput").value);
    Number(height = document.getElementById("heightInput").value);
    Number(startPosX = document.getElementById("startPosX").value);
    Number(startPosY = document.getElementById("startPosY").value);
    Number(goalPosX = document.getElementById("goalPosX").value);
    Number(goalPosY = document.getElementById("goalPosY").value);

    setup();
})

class Node {
    constructor(){
        this.children = [];
        this.parent = null;
        this.passible = true;
        this.tile = null;
        this.isGoal = false;
    }
}

let nodeMap = Array.from({length: height}, () => Array(gridLength).fill(0));
function buildNodeMap(){
    nodeMap = Array.from({length: height}, () => Array(gridLength).fill(0));
    for(let i = 0; i < height; i++){
        for(let j = 0; j < gridLength; j++){
            nodeMap[i][j] = new Node;
        }
    }
}

function buildGrid(){
    document.getElementById('grid').replaceChildren();

    let grid = document.createElement("table");
    document.getElementById("grid").appendChild(grid);

    for(let i = 0; i < height; i++){
        let row = document.createElement('tr');
        grid.appendChild(row); 
        for(let j = 0; j < gridLength; j++){
            nodeMap[i][j].tile = document.createElement('td');
            row.appendChild(nodeMap[i][j].tile);
            nodeMap[i][j].tile.style.width = "20px";
            nodeMap[i][j].tile.style.height = "20px";
            nodeMap[i][j].tile.style.border = "3px solid black";


            nodeMap[i][j].tile.addEventListener("click", () => {
                if(nodeMap[i][j].passible){
                    nodeMap[i][j].passible = false;
                }else{
                    nodeMap[i][j].passible = true;
                }
                
                nodeMap[i][j].tile.style.backgroundColor = "black";
            })

            if(i == startPosY && j == startPosX){
                nodeMap[i][j].tile.style.backgroundColor = 'green';
            }

            if(i == goalPosY && j == goalPosX){
                nodeMap[i][j].tile.style.backgroundColor = 'red';
            }
        }
    }
}

function findChildren(nodeMap){
    for(let i = 0; i < height; i++){
        for(let j = 0; j < gridLength; j++){
            // add the node to the left, right, up, and down to the children array
            if((j-1)>=0){
                nodeMap[i][j].children.push(nodeMap[i][(j-1)]);
            }
            if((j+1)<gridLength){
                nodeMap[i][j].children.push(nodeMap[i][(j+1)]);
            }
            if((i-1)>=0){
                nodeMap[i][j].children.push(nodeMap[(i-1)][j]);
            }
            if((i+1)<height){
                nodeMap[i][j].children.push(nodeMap[(i+1)][j]);
            }
        }
    }
}

function setup(){
    buildNodeMap();
    buildGrid();
    findChildren(nodeMap);
}

window.addEventListener("load",() =>{
    setup();
})