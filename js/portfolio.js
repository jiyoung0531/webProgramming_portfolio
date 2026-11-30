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