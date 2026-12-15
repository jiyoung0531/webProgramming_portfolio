const btn = document.querySelector('#mode');
 btn.addEventListener('click',()=>{
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')){
        btn.innerHTML ='<i class="fa-regular fa-sun"></i>LIGHT MODE';
    }else{
        btn.innerHTML ='<i class="fa-solid fa-moon"></i>DARK MODE';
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


const sections = document.querySelectorAll('.bubble>section');
const bubble = document.getElementById('bubble');
const duckWrap = document.getElementById('duckWrap');
const duckSound = document.getElementById('duckSound');

function showPage(id){
    sections.forEach((section)=>{
        section.classList.toggle('active',section.id===id);
    });
    bubble.classList.toggle('no', id=== 'project');
    AOS.refresh();    
    //클래스를 붙혔다가 떼면서 애니메이션 실행 안끊기게
    bubble.classList.remove('pop');
    duckWrap.classList.remove('hop');
    duckSound.classList.remove('quack');
    void bubble.offsetWidth;
    bubble.classList.add('pop');
    duckWrap.classList.add('hop');
    duckSound.classList.add('quack');

    window.scrollTo({ top: 0, behavior: 'instant' });   
    menu.classList.remove('active');                    
    subMenus.forEach((item) => item.classList.remove('open'));    
}

function focusCard(card){
    setTimeout(()=>{
         card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },100);
}

function route(){
    // #주소를 통해 보여줄 화면 결정
    const id = location.hash.slice(1) || 'hero';
    const target = document.getElementById(id);

    if(target && target.classList.contains('projectCard')){
        showPage('project');
        focusCard(target);
    }else if(target && target.tagName === 'SECTION'){
        showPage(id);
    }else{
        showPage('hero');
    }
}
window.addEventListener('hashchange', route);

route();
