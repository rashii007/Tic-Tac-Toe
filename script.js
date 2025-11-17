let btnz = document.querySelectorAll(".btn")
let resetBtn = document.querySelector(".reset-btn")
let newBtn = document.querySelector(".new-btn")
let msgCont = document.querySelector(".msg-cont")
let msg = document.querySelector(".msg")

let turnO = true;
let winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];
const resetGame = () => {
    turnO = true
    enableBtn()
    msgCont.classList.add("hide")
}
const disableBtn = () => {
    for (let btn of btnz) {
        btn.disabled = true
    }
}
const enableBtn = () => {
    for (let btn of btnz) {
        btn.disabled = false
        btn.innerText = ""
    }
}
btnz.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (turnO) {
            btn.innerText = "O"
            btn.style.color = "#19d7d7ff"
            turnO = false
        }
        else {
            btn.innerText = "X"
            btn.style.color = "#E5E9C5"
            turnO = true
        }
        btn.disabled = true
        checkWinner()
    })
})
const showWinner = (winner) => {
    msg.innerText = `🎉 Winner is ${winner}🎉`
    msgCont.classList.remove("hide")
    disableBtn()
}
const checkWinner = () => {
    for (let position of winPatterns) {
        let pos1 = btnz[position[0]].innerText
        let pos2 = btnz[position[1]].innerText
        let pos3 = btnz[position[2]].innerText

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                showWinner(pos1)
            }
        }
    }
}
newBtn.addEventListener("click", resetGame)
resetBtn.addEventListener("click", resetGame)