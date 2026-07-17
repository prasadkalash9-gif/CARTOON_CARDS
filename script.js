let main = document.getElementById("main");
let arr = 
["https://i.pinimg.com/1200x/5f/00/ce/5f00ce0ffa1260609cac8f690a9b0864.jpg",
"https://i.pinimg.com/1200x/0c/83/bf/0c83bf1b51fdc02c5f9c45940c9385ff.jpg",
"https://i.pinimg.com/736x/13/b0/89/13b089674155707081967eae7c89a766.jpg",
"https://i.pinimg.com/736x/d0/1b/07/d01b07d9ba7299326824b3914c9e25f9.jpg",
"https://i.pinimg.com/736x/8d/cd/3e/8dcd3e3dfddff628241e0640ee60b170.jpg",
"https://i.pinimg.com/736x/50/45/51/504551d64567a27586dfe5b37728c9c3.jpg"];
let s = "";
for(let i = 1; i <= 44; i++){
    let r = Math.floor(Math.random()*arr.length);
    s += `<div class = "card"><img src = ${arr[r]}></div>`;
}
main.innerHTML = s;

