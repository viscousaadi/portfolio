let box1 = document.querySelector(".box1");
let box2 = document.querySelector(".box2");
let box3 = document.querySelector(".box3");
let box4 = document.querySelector(".box4");
box1.addEventListener('mouseover', ()=> addInfo(1))
box2.addEventListener('mouseover', ()=> addInfo(2))
box3.addEventListener('mouseover', ()=> addInfo(3))
box4.addEventListener('mouseover', ()=> addInfo(4))

box1.addEventListener('mouseout', ()=> removeinfo(1))
box2.addEventListener('mouseout', ()=> removeinfo(2))
box3.addEventListener('mouseout', ()=> removeinfo(3))
box4.addEventListener('mouseout', ()=> removeinfo(4))

function addInfo(boxIndex){
    let boxtxt = "box"+ boxIndex + "-txt";
    let skilltext = "skillmaintext" + boxIndex;
    let boxclass = document.querySelector(`#${boxtxt}`);
    let skillclass = document.querySelector(`#${skilltext}`);
    
    boxclass.classList.add("display");
    skillclass.classList.add("display");
    

}

function removeinfo(boxIndex){
    let boxtxt = "box"+ boxIndex + "-txt";
    let skilltext = "skillmaintext" + boxIndex;
    let boxclass = document.querySelector(`#${boxtxt}`);
    let skillclass = document.querySelector(`#${skilltext}`);
    boxclass.classList.remove("display");
    skillclass.classList.remove("display");
}

