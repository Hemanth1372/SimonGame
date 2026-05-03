let colorCode = {
    1: "red",
    2: "blue",
    3: "green",
    4: "yellow"
};

let level = 0;
let boxes = [];
let playerBoxes = [];
let started = false;

$(document).keydown(function (event) {
    if (!started && event.key === "a") {
        started = true;
        level = 1;
        setTimeout(function () {
            $(".heading").text("Level " + level);
            gameStart();
        }, 500);
    }
});

function randomGenerator() {
    return Math.floor(Math.random() * 4) + 1;
}

function gameStart() {
    playerBoxes = [];

    let num = randomGenerator();
    boxes.push(colorCode[num]);

    animateBox(num);
}

function animateBox(num) {
    $("#" + colorCode[num]).fadeOut(100).fadeIn(100);
}

$("button").click(function () {
    if (!started) return;

    let clickedId = ($(this).attr("id"));
    playerBoxes.push(clickedId);

    animateBox(clickedId);
    checkAnswer(playerBoxes.length - 1);
});

function checkAnswer(index) {
    if (playerBoxes[index] === boxes[index]) {
        if (playerBoxes.length === boxes.length) {
            setTimeout(function () {
                level++;
                $(".heading").text("Level " + level);
                gameStart();
            }, 1000);
        }

    } else {
        $(".heading").text("You Lose! Press A to Restart");
        started = false;
        boxes = [];
        level = 0;
    }
}