let boxes = document.querySelectorAll('.btn');
let reset = document.querySelector('#Reset');
let newGame = document.querySelector('#New');
let body = document.querySelector('body');
let msgContainer = document.querySelector('.msgContainer');
let msg = document.querySelector('.msg');

let turn = true;

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (turn) {
            box.innerHTML = 'X';
            box.style.color = 'red';
            turn = false;
        } else {
            box.innerHTML = 'O';
            box.style.color = 'blue';
            turn = true;
        }
        box.disabled = true;

        checkWinner();

    });
});

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    };
}
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    };
}

const resetGame = () => {
    turn = true;
    enableBoxes();
    msgContainer.classList.add('hide');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

newGame.addEventListener('click', () => {
    resetGame();
});

reset.addEventListener('click', () => {
    resetGame();
});

const showWinner = (Winner) => {
    msg.innerText = `Congradulation, Winner is ${Winner}`;
    msgContainer.classList.remove('hide');
    disableBoxes();
}

const checkWinner = () => {
    for (let point of winningCombos) {
        let box1 = boxes[point[0]].innerText;
        let box2 = boxes[point[1]].innerText;
        let box3 = boxes[point[2]].innerText;
        if (box1 != '' && box2 != '' && box3 != '') {
            if (box1 === box2 && box2 === box3) {
                showWinner(box1);
                disableBoxes();
            }
        }
    }
};


