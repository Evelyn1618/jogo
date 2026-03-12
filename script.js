//Mapeamento dos elementos de tela
const bala = document.querySelector("#bala")
const tempo = document.querySelector("#tempo")
const acertos = document.querySelector("#acertos")
const gameOver = document.querySelector("#game-over")
const btnInicio = document.querySelector("#btn-inicio")
const telaInicio = document.querySelector("aside")
const telaJogo = document.querySelector("main")
const root = document.documentElement

//Variáveis de ínicio
var qtdAcertos = 0, velocidade = 1000
var minutos = 2, segundos = 0
var min = 5, max = 95, temporizador, timer

timer = setInterval(()=>{
    segundos--
    if( segundos == -1 ){
        minutos--
        segundos = 59
    }

    tempo.innerHTML = (segundos < 10)
                      ?  minutos + ":0" + segundos
                      :  minutos + ":" + segundos

    if( minutos == 0 && segundos ==0 )  {
        gameOver.style.display = "block"
        bala.style.pointerEvents = "none"
        clearInterval(temporizador)
        clearInterval(timer)
    }                  
}, 1000)

//Evento de clique sobre a bala
bala.addEventListener("click" , ()=>{
    bala.style.pointerEvents = "none"
    bala.src = "../img/bala_hit.png"

    setTimeout(()=>{
        bala.style.pointerEvents = "all"
        bala.src = "../img/bala.png"
    }, 1500)
    
    qtdAcertos++
    acertos.innerHTML = qtdAcertos

    velocidade-=20
    clearInterval(temporizador)
    temporizador = setInterval(moveBala, velocidade)
    root.style.setProperty("--velocidade", velocidade/1000 + "s")
})

//Evento fe inicio do jogo
btnInicio.addEventListener("click", ()=>{
    telaInicio.style.display = "none"
    telaJogo.style.display = "block"


    //Temporizador para movimento da bala
     temporizador = setInterval(moveBala, velocidade)

})

function moveBala() {
    let vertical =  Math.floor(Math.random() * (max - min + 1)) + min
    let horizontal = Math.floor(Math.random() * (max - min + 1)) + min

    root.style.setProperty("--vertical" , vertical + "%")
    root.style.setProperty("--horizontal" , horizontal + "%")

    console.log("Y = " + vertical)
    console.log("X = " + horizontal)
    console.log("velocidade = " + velocidade)
}