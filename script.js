const ball = document.querySelector(".ball")

const fragment = document.createDocumentFragment()


for(let i = 1; i <= 12; i++) {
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

const values = ["it is\ncertain", "it is\ndecidedly\nso", "without a\ndoubt", "yes, \ndefinitely", "you may\nrely on\nit", "as i see\nit, yes", "most\nlikely", "outlook\ngood", "Yes", "signs point\nto yes", "reply hazy\ntry again", "ask again\nlater", "better not\ntell you\nnow", "cannot\npredict\nnow", "Concentrate\n and ask\nagain", "dont count\non it", "my reply\nis no", "my sources\nsay no", "outlook not\nso good", "very\ndoubtful"]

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

document.body.addEventListener("click", (e) => {
  if (e.target !== e.currentTarget) {
    return
  }
  const color = calculateColor()
  const root = document.documentElement;
  root.style.setProperty('--THEcolor', color)
  const lightness = getPerceivedLuminance(color)
  if (lightness >= 128) {
    root.style.setProperty('--contrastColor', '#000000')
  } else {
    root.style.setProperty('--contrastColor', '#ffffff')
  }
})

function calculateColor() {
  let color = "#"
  for (let i = 1; i <= 6; i++) {
    let options = ["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F"]
    let chosenOption = options[Math.floor(Math.random() * options.length)]
    color = color + chosenOption
  }
  return color
}

function getPerceivedLuminance(hex) {
  hex = hex.replace(/^#/, '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  const luminance = (0.2126 * r) + (0.7152 * g) + (0.0722 * b)
  return Math.round(luminance)
}

