const ct = document.querySelector('.ct');
const regBt = document.querySelector('.reg-bt');
const logBt = document.querySelector('.log-bt');

regBt.addEventListener('click', () => {
    ct.classList.add('active');
});

logBt.addEventListener('click', () => {
    ct.classList.remove('active');
});
const ojo=document.querySelector(".ojo");//para buscar el documento
const ojo2=document.querySelector(".ojo2");
const psw=document.querySelector("#password");
const psw2=document.querySelector(".psw2");
document.querySelector(".ojo").addEventListener("click",cambio);
document.querySelector(".ojo2").addEventListener("click",cambios);

function cambio(){
    let imagen=ojo.getAttribute("src");
    if(imagen=="../img/ojocerrado.png"){
    ojo.src="../img/ojoabierto.png";
    psw.setAttribute("type","text");
    } else{
    ojo.src="../img/ojocerrado.png";
    psw.setAttribute("type","password")
    }
}
function cambios(){
    let imagen=ojo2.getAttribute("src");
    if(imagen=="../img/ojocerrado.png"){
    ojo2.src="../img/ojoabierto.png";
    psw2.setAttribute("type","text");
    } else{
    ojo2.src="../img/ojocerrado.png";
    psw2.setAttribute("type","password");
    }
}


