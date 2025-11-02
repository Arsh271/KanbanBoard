

function addTask(){

    let element = document.getElementById("toDo");
    let input = document.getElementById("inputTask")
    let div =document.createElement("div")
    // div.style.backgroundColor= "white"
  
    div.textContent=input.value
   
    div.style.marginBottom = "5px";
    // div.style.position="absolute";
    div.style.cursor="move"
    
    div.id = "toDo-" +Date.now()

    div.draggable=true;

    // When dragging starts, store the text

    div.addEventListener("dragstart",(e)=>{
        e.dataTransfer.setData("text/plain",e.currentTarget.id);
    });
   element.appendChild(div)
   
   input.value=""
  
}
function handleDragOver(e){
    e.preventDefault();
}

function handleDrop(e){
    e.preventDefault();


    const id = e.dataTransfer.getData("text/plain")
    const dragged = document.getElementById(id)


    if(dragged){
        e.currentTarget.appendChild(dragged)
    }


}


