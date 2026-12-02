const btn = document.querySelector('#mode');
 btn.addEventListener('click',()=>{
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')){
        btn.textContent ="라이트 모드";
    }else{
        btn.textContent ="다크 모드";
    }
});

const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

hamburgerBtn.addEventListener('click', () => {
menu.classList.toggle('active');
});

const cards = document.querySelectorAll('.projectCard');

cards.forEach((card) => {
    card.addEventListener('click', ()=> {
        card.classList.toggle('open');
    });
});

const subMenus = document.querySelectorAll('.sub');
subMenus.forEach((item) => {
   const link = item.querySelector('a');
   link.addEventListener('click', (e) => {
       e.preventDefault();
       subMenus.forEach((other) => {
              if(other !== item){
                  other.classList.remove('open');       
       }});
       item.classList.toggle('open');
   });
});

document.addEventListener('click', (e) => {
    if(!e.target.closest('.sub')){
        subMenus.forEach((item) => {
            item.classList.remove('open');
        });
    }
});

AOS.init({
    duration: 1000
});
