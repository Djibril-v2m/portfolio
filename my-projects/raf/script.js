const color = document.querySelector('button');
const body = document.querySelector('body')
const title = document.querySelector('h1')
const text= ['aaaa','bbbbb','cccccc','ddddddddd']
let index = 0;
let num = 0
color.addEventListener('click',function(){
    let type = ["red","white"  ,"yellow","#38f"];
    
    body.style.background = type[index];
    
    index++;
    if (index>3){
        index=0;
    };
});
function change(){
    title.style.opacity = 0;
    title.style.transform = "translatey(0)";
    setTimeout(()=>{
        num++;
        if (index >= text.length) {
            num = 0;
        }
    title.textContent = text[num];
    title.style.opacity = 1;
    title.style.transform = "translatey(10px)";
    
    if (num>text.length){
        num =0;
    }},500);
}
change();
setInterval(change,2000)

const n = document.getElementsByClassName('a')
n.addEventListener('click',function(){
    alert('ooooooooo')
});

