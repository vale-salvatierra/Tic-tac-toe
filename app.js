const cuadro = document.querySelectorAll('.cuadro')
const turnoBox = document.querySelector('.turno')
const btnRestart = document.querySelector('#btnRestart')
let Mymodal = document.querySelector('#xModal')
const btnClose = document.querySelector('#btnClosex')
const bg = document.getElementById("background");

let arrX = []
let arrO = []
let turno = "X"

const restart = () => {
    
bg.classList.add("pixelated");
    setTimeout(() => {
        bg.classList.remove("pixelated");
    }, 1500);

    arrX = []
    arrO = []
    turno = "X"
    cuadro.forEach(c => {
        c.textContent = ''
        c.style.pointerEvents = 'auto'
        c.classList.remove('selected')
    })
}

btnRestart.addEventListener('click', () => {
    restart()
})



function cambiarImagenModal(rutaImagen) {
    const imagen = document.getElementById("modalImage");
    if (imagen) {
        imagen.src = rutaImagen;
    }
}

const showModal = () => {
    Mymodal.style.display = "block"
}

const hideModal = () => {
    Mymodal.style.display = "none"
}


btnClose.addEventListener('click', (event) => {
    hideModal()
    restart(event)

})

const ganadores = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [1, 5, 9],
    [3, 5, 7],
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9]
]

const VerificarGanadores = (arr) => {
    return ganadores.some(patron => patron.every(num => arr.includes(num)))
}

cuadro.forEach(c =>
    c.addEventListener('click', (event) => {
        let num = parseInt(event.target.id)
        event.target.classList.add('selected')
        event.target.style.pointerEvents = 'none'
        if (turno == "X") {
            arrX.push(num)
            event.target.textContent = "X"
            turno = "O"
            turnoBox.textContent = "O"
            
            if (VerificarGanadores(arrX)) {
                cambiarImagenModal("assets/61Ms7R-Ew6L.jpg")
                showModal()
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            }
        } else if (turno == "O") {
            arrO.push(num)
            event.target.textContent = "O"
            turno = "X"
            turnoBox.textContent = "X"
            if (VerificarGanadores(arrO)) {
                cambiarImagenModal("assets/circle.jpg")
                showModal()
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            }
        }
    })
)
