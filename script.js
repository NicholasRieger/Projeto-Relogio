const display = document.querySelector('.display')

function mostraHora(){
    let data = new Date()

    display.textContent = data.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    })
}

mostraHora()
setInterval(mostraHora, 1000)



