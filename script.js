const ball = document.querySelector(".ball")

const fragment = document.createDocumentFragment()


for (let i = 1; i <= 12; i++) {
    const div = document.createElement("div")
    let NameId
    let NameClass
    if (i <= 6) {
        NameId = "hex"
        NameClass = "hexs"
    } else {
        NameId = "tri"
        NameClass = "tris"
    }
    div.id = NameId + i
    div.className = NameClass
    fragment.appendChild(div)
}

const values = ["it is\ncertain", "it is\ndecidedly\nso", "without a\ndoubt", "yes, \ndefinitely", "you may\nrely on\nit", "as i see\nit, yes", "most\nlikely", "outlook\ngood", "Yes", "signs point\nto yes", "reply hazy\ntry again", "ask again\nlater", "better not\ntell you\nnow", "cannot\npredict\nnow", "Concentrate\n and ask\nagain", "dont count\non it", "my reply\nis no", "my sources\nsay no", "outlook not\nso good", "very\ndoubtful", "Im not even a\nmagic 8\nball", "WHY ARE YOU ASKING\nME?", "This is\nstressful", "I dont\nknow?", "its your turn\nto decide", "its quantum\nphysics", "reflect\ninwardly"]

ball.appendChild(fragment)

ball.addEventListener('click', () => {
    if (ball.classList.contains('is-bouncing')) return
    ball.classList.add('is-bouncing')
})
ball.addEventListener('animationend', (e) => {
    if (e.target === ball) {
        ball.classList.remove('is-bouncing')
        const value = values[Math.floor(Math.random() * values.length)]
        whipUpdateValue(value)
    }
})

const questioner = document.querySelector("#submit-btn")

questioner.addEventListener("click", () => {
    const event = new Event("click")
    ball.dispatchEvent(event)
})

const clearBtn = document.querySelector("#clear-btn")

clearBtn.addEventListener("click", () => {
    const question = document.querySelector("#question")
    question.value = ""
})

function whipUpdateValue(newValue) {
    const input = document.getElementById('given-answer')
    const overlay = document.getElementById('whipOverlay')
    overlay.textContent = input.value
    overlay.classList.remove('whip-out', 'whip-in')
    void overlay.offsetWidth
    overlay.classList.add('whip-out')
    setTimeout(() => {
        input.value = newValue
        overlay.textContent = newValue
        overlay.classList.remove('whip-out')
        overlay.classList.add('whip-in')
    }, 120)
    setTimeout(() => {
        overlay.classList.remove('whip-in')
        overlay.textContent = ""
    }, 370)
}

function hexToRgbSimple(hex) {
    const num = parseInt(hex.replace('#', ''), 16)
    return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255,
    }
}

document.body.addEventListener("click", (e) => {
    if (e.target !== e.currentTarget) {
        return
    }
    let color = calculateColor()
    let rgbColor = hexToRgbSimple(color)

    while (rgbColor.r >= 238 && rgbColor.g >= 238 && rgbColor.b >= 238) {
        color = calculateColor()
        rgbColor = hexToRgbSimple(color)
    }
    const root = document.documentElement;
    root.style.setProperty('--THEcolor', color)
    const lightness = getPerceivedLuminance(rgbColor)
    if (lightness >= 128) {
        root.style.setProperty('--contrastColor', '#000000')
    } else {
        root.style.setProperty('--contrastColor', '#ffffff')
    }
})

function calculateColor() {
    let color = "#"
    for (let i = 1; i <= 6; i++) {
        let options = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"]
        let chosenOption = options[Math.floor(Math.random() * options.length)]
        color = color + chosenOption
    }
    return color
}

function getPerceivedLuminance(rgb) {
    const luminance = (0.2126 * rgb.r) + (0.7152 * rgb.g) + (0.0722 * rgb.b)
    return Math.round(luminance)
}

