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
    }
}

let nodeMap = buildNodeMap(gridLength, height);
function buildNodeMap(gridLength, height){
    let nodeMap = Array.from({length: height}, () => Array(gridLength).fill(0));
    for(let i = 0; i < height; i++){
        for(let j = 0; j < gridLength; j++){
            nodeMap[i][j] = new Node;
        }
    }
    return nodeMap;
}

function buildGrid(nodeMap){
    document.getElementById('grid').replaceChildren();

    let grid = document.createElement("table");
    document.getElementById("grid").appendChild(grid);

    for(let i = 0; i < height; i++){
        let row = document.createElement('tr');
        grid.appendChild(row); 
        for(let j = 0; j < gridLength; j++){
            nodeMap[i][j].tile = document.createElement('td');
            row.appendChild(nodeMap[i][j].tile);
            nodeMap[i][j].tile.style.width = "40px";
            nodeMap[i][j].tile.style.height = "40px";
            nodeMap[i][j].tile.style.border = "3px solid black";


            nodeMap[i][j].tile.addEventListener("click", () => {
                if(nodeMap[i][j].passible){
                    nodeMap[i][j].passible = false;
                    nodeMap[i][j].tile.style.backgroundColor = "black";
                }else{
                    nodeMap[i][j].passible = true;
                    nodeMap[i][j].tile.style.backgroundColor = "white";
                }
                
                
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

class Algorithm{
    constructor(nodeMap){
        if(this.constructor === Algorithm) {
            throw new Error("Please do not initialize the abstract class");
        }
        this.nodeMap = nodeMap;
        this.nodesVisited = [];
        this.nodesOnPath = [];
    }

    findPath(nodeMap){
        // Abstract so nothing specifically defined here
    }

    colorNodes(nodesVisited, nodesOnPath){
        for (let node of nodesVisited)
        {
            node.tile.style.backgroundColor = "DarkSeaGreen";
        }
        for (let node of nodesOnPath){
            node.tile.style.backgroundColor = "DarkGreen";
        }

        for(let i = 0; i < nodeMap.length; i++){
            for(let j = 0; j < nodeMap[i].length; j++){
                if(nodeMap[i][j].passible == false){
                    nodeMap[i][j].tile.style.backgroundColor = "black";
                } 
            }
        }

        nodeMap[startPosY][startPosX].tile.style.backgroundColor = "green";
        nodeMap[goalPosY][goalPosX].tile.style.backgroundColor = "red";
    }
}

class BreadthFirstSearch extends Algorithm{
    constructor(nodeMap){
        super(Algorithm);
        this.nodesVisited = []
        this.nodesOnPath = []
        this.queue = [];
    }

    findPath(nodeMap){
        super.findPath();

        let startNode = nodeMap[startPosY][startPosX]
        let goalNode = nodeMap[goalPosY][goalPosX]

        let curr = startNode;
        if(startNode == goalNode){
            return;
        }
        this.nodesVisited.push(startNode);

        let goalFound = false;
        
        while (curr != goalNode){
            try{
                for(let i = 0; i < curr.children.length; i++){
                    if((!this.nodesVisited.includes(curr.children[i])) && (curr.children[i].passible)){
                        if(curr.children[i] === goalNode){
                            curr.children[i].parent = curr;
                            this.nodesVisited.push(curr.children[i]);
                            goalFound = true;
                            curr = goalNode;
                            break;
                        }else{
                            curr.children[i].parent = curr;
                            this.nodesVisited.push(curr.children[i]);
                            this.queue.push(curr.children[i]);
                        }
                    }
                }

                if(goalFound){
                    break;
                }

                curr = this.queue.shift();
            }catch (error){
                break;
            }
        }
        
        if(goalFound){
            while(curr.parent != null){
                this.nodesOnPath.push(curr);
                curr = curr.parent;
            }
        }

    }
}



function setup(){
    nodeMap = buildNodeMap(gridLength, height);
    buildGrid(nodeMap);
    findChildren(nodeMap);
    BFS = new BreadthFirstSearch(nodeMap);
}

document.getElementById("BFSButton").addEventListener("click", () => {
    try{
        BFS.findPath(nodeMap);
        BFS.colorNodes(BFS.nodesVisited, BFS.nodesOnPath);
    }catch (error) {
        if (error instanceof TypeError){
            if(goalPosX < 0 || goalPosX > gridLength || startPosX < 0 || startPosX > gridLength || goalPosY < 0 || goalPosY > height || startPosY < 0 || startPosY > height){
                alert("Start or Goal position is out of bounds");
                return
            }
            alert("Failed to reset the board before new search... resetting board");
            setup();
        }else{
            throw error;
        }
    }
})

document.getElementById("reset").addEventListener("click", () => {
    setup();
})

window.addEventListener("load",() =>{
    setup();
})