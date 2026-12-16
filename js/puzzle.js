var rows = 3;
var columns = 3;

var currTile;
var otherTile; //refers to the blank tile

var turns = 0;

//var imgOrder = ["../games/screenshots/1", "../games/screenshots/2", "../games/screenshots/3", "../games/screenshots/4", "../games/screenshots/5", "../games/screenshots/6", "../games/screenshots/7", "../games/screenshots/8", "../games/screenshots/9"];
var imgOrder = ["../games/screenshots/4","../games/screenshots/2", "../games/screenshots/8","../games/screenshots/5","../games/screenshots/1", "../games/screenshots/6", "../games/screenshots/7",    "../games/screenshots/9", "../games/screenshots/3" ];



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


            //adding drag functionality 
            tile.addEventListener("dragstart", dragStart); //when click an image to drag it
            tile.addEventListener("dragover", dragOver); //moving image around while being clicked
            tile.addEventListener("dragonter", dragEnter); //when dragging an image onto another one
            tile.addEventListener("dragleave", dragLeave); //dragged image leaving another image
            tile.addEventListener("drop", dragDrop); //dragg an image over another, drop image
            tile.addEventListener("dragend", dragEnd); //after drag drop, swap two tiles

            document.getElementById("board").append(tile);

        }
    }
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

    if(!otherTile.src.includes("9.png")){
        return;
    }

    let currCoords = currTile.id.split("-"); //ex: "0-0" -> ["0", "0"]
    let r = parseInt(currCoords[0]);
    let c = parseInt(currCoords[1]);

    let otherCoords = otherTile.id.split("-"); 
    let r2 = parseInt(otherCoords[0]);
    let c2 = parseInt(otherCoords[1]);


    //chech for adjency
    let moveLeft = r == r2 && c2 == c-1;
    let moveRight = r == r2 && c2 == c+1;

    let moveUp = c == c2 && r2 == r-1;
    let moveDown = c == c2 && r2 == r+1;

    let isAdjacent = moveLeft || moveRight || moveUp || moveDown; //if satifies any of these conditions, 
                                                                  //that means the current tile is either 
                                                                  // to the left/right/above or down the taregt tile

    if(isAdjacent){

        //basically swaping the images and not the position of the tiles
        let currImg = currTile.src;
        let otherImg = otherTile.src;
    
        currTile.src = otherImg;
        otherTile.src = currImg;

        turns =+ 1;
        document.getElementById("turns").innerText = turns;
    }
}