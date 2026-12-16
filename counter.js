let count=0;
function updateCount(){
    document.getElementById("count").innerHTML=count;
}
function increaseCount(){
    count++;
    updateCount();
}