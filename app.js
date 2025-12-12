let btn_1=document.querySelector(".btn_1")
let btn_2=document.querySelector(".btn_2")
let btn_3=document.querySelector(".btn_3")
let btn_4=document.querySelector(".btn_4")
let header=document.querySelector(".header");
let text=document.querySelector(".content h1");

btn_1.addEventListener('click',()=>{
    btn_1.style.backgroundColor='#FFFFFF';
    btn_2.style.backgroundColor='rgba(0,0,0,0.7)';
    btn_3.style.backgroundColor='rgba(0,0,0,0.7)';
    btn_4.style.backgroundColor='rgba(0,0,0,0.7)';
    text.textContent='Mercedes benz S class s600';
    header.style.backgroundImage='url(./Mers.jpg)';
    

});

btn_2.addEventListener('click',()=>{
    btn_2.style.backgroundColor='#FFFFFF';
    btn_1.style.backgroundColor='rgba(0,0,0,0.7)';
    btn_3.style.backgroundColor='rgba(0,0,0,0.7)';
    btn_4.style.backgroundColor='rgba(0,0,0,0.7)';
    text.textContent='BMW';
    header.style.backgroundImage='url(./bmw.jpg)';
    

});

btn_3.addEventListener('click',()=>{
    btn_3.style.backgroundColor='#FFFFFF';
    btn_1.style.backgroundColor='rgba(0,0,0,0.7)';
    btn_2.style.backgroundColor='rgba(0,0,0,0.7)';
    btn_4.style.backgroundColor='rgba(0,0,0,0.7)';
    text.textContent='BYD chempion';
    header.style.backgroundImage='url(./BYD.webp)';
    

});

btn_4.addEventListener('click',()=>{
    btn_4.style.backgroundColor='#FFFFFF';
    btn_1.style.backgroundColor='rgba(0,0,0,0.7)';
    btn_2.style.backgroundColor='rgba(0,0,0,0.7)';
    btn_3.style.backgroundColor='rgba(0,0,0,0.7)';
    text.textContent='BYD sealion';
    header.style.backgroundImage='url(BYDsealion.webp)';
    

});
