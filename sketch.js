document.addEventListener("DOMContentLoaded", function(){
    let tema = window.localStorage.getItem("modo");
    const botao = document.getElementById("fundoBotao");
    const botaozin = document.getElementById("bolinhaBotao");
    

    function modoPalmeiras() {
        botao.classList.remove("tran");
        botaozin.classList.remove("tran");
        document.body.classList.remove('escuro');
        window.localStorage.setItem('modo', null);
    }
    
    function modoCorinthians() {
        botao.classList.add("tran");
        botaozin.classList.add("tran");
        document.body.classList.add('escuro');
        window.localStorage.setItem('modo', 'corinthians');
    }
    
    if (tema === "corinthians"){
        modoCorinthians();
    }
    
    botao.addEventListener('click', function(){
        botao.classList.toggle("tran");
        botaozin.classList.toggle("tran");
        let tema = window.localStorage.getItem('modo')
        tema === "corinthians" ? modoPalmeiras() : modoCorinthians() ;
    });
});