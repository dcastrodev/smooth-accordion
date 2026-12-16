const pergunta = document.querySelectorAll(".faqlist > li")
let resposta = document.querySelectorAll(".resposta")
const simboloPergunta = document.querySelectorAll(".pergunta span")
const alturaResposta = document.querySelectorAll(".resposta .contentR")
const alturaMinima = window.getComputedStyle(document.documentElement).getPropertyValue('--altura')

let jaClicou = null;
let valorClicado = null;

function atualizarVariavelCss(valorAtualizado){
    document.documentElement.style.setProperty('--altura', valorAtualizado)
}


pergunta.forEach(function(item,indice){
    item.addEventListener('click', ()=>{
        resposta.forEach(function(resp, posicao){
            resposta[posicao].classList.remove("ativo")
            simboloPergunta[posicao].classList.remove("aberto")
        })

        let valorAtualizado = alturaResposta[indice].clientHeight+ parseInt(alturaMinima);
        

        valorAtualizado = valorAtualizado.toString() + 'px';
        atualizarVariavelCss(valorAtualizado)

        resposta[indice].classList.add("ativo")
        valorClicado = indice;
        simboloPergunta[indice].classList.add("aberto")

        if(valorClicado === jaClicou){
            resposta[indice].classList.remove("ativo")
            simboloPergunta[indice].classList.remove("aberto")
            jaClicou = null;
            valorClicado = null;
        }else{
            jaClicou = valorClicado;
        }
    })
})


