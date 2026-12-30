var rows = 3;
var columns = 3;

var currTile;
var otherTile; //refers to the blank tile

var turns = 0;
var solved = false;

//var imgOrder = ["../games/screenshots/1", "../games/screenshots/2", "../games/screenshots/3", "../games/screenshots/4", "../games/screenshots/5", "../games/screenshots/6", "../games/screenshots/7", "../games/screenshots/8", "../games/screenshots/9"];
var imgOrder = ["../games/screenshots/2","../games/screenshots/4", "../games/screenshots/8","../games/screenshots/5","../games/screenshots/1", "../games/screenshots/6", "../games/screenshots/7",    "../games/screenshots/9", "../games/screenshots/3" ];



window.onload = function(){ //will calculate the images into the puzzle board
    for(let r=0; r<rows; r++) {

        for(let c=0; c<columns; c++) {

            /* this is doing in the html: <img id=0-0 src="1.jpg"> 
                                          <img id=0-1 src="1.jpg">    
                                                    (...) 
            */

            let tile = document.createElement("img"); //created an image tag <img>
            tile.id = r.toString() + "-" + c.toString();
            tile.src = imgOrder.shift() + ".png";


            tile.addEventListener("click", clickTile); //click a tile next to the blank one

            //adding drag functionality 
            tile.addEventListener("dragstart", dragStart); //when click an image to drag it
            tile.addEventListener("dragover", dragOver); //moving image around while being clicked
            tile.addEventListener("dragenter", dragEnter); //when dragging an image onto another one
            tile.addEventListener("dragleave", dragLeave); //dragged image leaving another image
            tile.addEventListener("drop", dragDrop); //dragg an image over another, drop image
            tile.addEventListener("dragend", dragEnd); //after drag drop, swap two tiles

            document.getElementById("board").append(tile);

        }
    }

    document.getElementById("shuffleButton").addEventListener("click", shuffle);
}

function isBlank(tile){
    return tile.src.endsWith("/9.png");
}

function areAdjacent(a, b){
    let [r, c] = a.id.split("-").map(Number); //ex: "0-1" -> [0, 1]
    let [r2, c2] = b.id.split("-").map(Number);
    return Math.abs(r - r2) + Math.abs(c - c2) === 1; //left, right, up or down
}

//basically swaping the images and not the position of the tiles
function swap(a, b){
    let img = a.src;
    a.src = b.src;
    b.src = img;
}

function move(tile, blank){
    if(solved || !isBlank(blank) || !areAdjacent(tile, blank)) return;

    swap(tile, blank);
    turns += 1;
    document.getElementById("turns").innerText = turns;

    let tiles = [...document.querySelectorAll("#board img")];
    solved = tiles.every((t, i) => t.src.endsWith("/" + (i + 1) + ".png"));
    if(solved){
        document.getElementById("puzzleStatus").innerText = "LEVEL CLEAR! Solved in " + turns + " turns";
    }
}

function clickTile(){
    let blank = [...document.querySelectorAll("#board img")].find(isBlank);
    move(this, blank);
}

//shuffles by making random legal moves, so it can always be solved
function shuffle(){
    let tiles = [...document.querySelectorAll("#board img")];
    let last = null;
    for(let i = 0; i < 80; i++){
        let blank = tiles.find(isBlank);
        let options = tiles.filter(t => t !== last && areAdjacent(t, blank));
        let pick = options[Math.floor(Math.random() * options.length)];
        swap(pick, blank);
        last = blank;
    }
    turns = 0;
    solved = false;
    document.getElementById("turns").innerText = turns;
    document.getElementById("puzzleStatus").innerText = "";
}

function dragStart(){
    currTile = this; //this refer to the image tile being dragged
}

function dragOver(e){
    e.preventDefault();
}
function dragEnter(e){
    e.preventDefault();
}
function dragLeave(){
}

function dragDrop(){
    otherTile = this; //this refers to the img tile being dropped on
}

function dragEnd(){
    if(otherTile) move(currTile, otherTile);
    otherTile = null;
}
