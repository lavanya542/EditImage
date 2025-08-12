const canvas=document.getElementById("canvas");
const canvasContainer=document.querySelector('.canvasContainer');
const brightness=document.getElementById('brightness');
const contrast=document.getElementById('contrast');
const grayscale=document.getElementById('grayscale');
let image=new Image();
const ctx=canvas.getContext('2d');
const upload=document.getElementById('upload');
upload.addEventListener('change',function(e){
    let file=e.target.files[0];
    const reader=new FileReader();
    reader.onload=function(e){
        image.src=e.target.result;
    }
    reader.readAsDataURL(file);
})
image.onload=function(){
    console.log("image is onloading");
    canvas.width=image.width;
    canvas.height=image.height;
    ctx.drawImage(image,0,0);
    canvasContainer.style.display='block';
}
function applyFilters(){
    const bright=brightness.value;
    const contrastval=contrast.value;
    const grayscaleval=grayscale.value;
    ctx.filter=`
    brightness(${bright}%)
    contrast(${contrastval}%)
    grayscale(${grayscaleval}%)
    `
    ctx.drawImage(image,0,0);
}
brightness.addEventListener("change",applyFilters);
contrast.addEventListener("change",applyFilters);
grayscale.addEventListener("change",applyFilters);
document.getElementById('download').addEventListener("click",function(){
    let link=document.createElement('a');
    link.href=canvas.toDataURL();
    link.download="edited-image.png";
    link.click();
})