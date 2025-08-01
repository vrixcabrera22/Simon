let gamePattern = [];
let buttonColors = ["red", "blue", "green", "yellow"];
let userClickedPattern = [];
let level = 0


const nextSequence = () => {
    let randomNumber = Math.floor(Math.random() * 4);
    let randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    $('#' + randomChosenColor).fadeOut(100).fadeIn(100);
    playSound(randomChosenColor);
    level++
    $('h1').text('Level ' + level);
    userClickedPattern = [];
}


$('.btn').on('click', function () {
    
    let userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    checkAnswer(userClickedPattern.length - 1);
    playSound(userChosenColour);
    animatePress(userChosenColour);
})


const playSound = (name) => {
    let audio = new Audio('sounds/' + name + '.mp3');
    audio.play();
}


const animatePress = (currentColor) => {
    $('.' + currentColor).addClass('pressed');
    setTimeout(() => {
        $('.' + currentColor).removeClass('pressed');
    }, 100);
}


let started = false;
$(document).on("keydown", () => {
  if (!started) {
    nextSequence();
    started = true;
  }
});


const checkAnswer = (currentLevel) => {
    if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) { 
        if (userClickedPattern.length === gamePattern.length) {
        setTimeout(() => {
            nextSequence();
        }, 1000);
    } 
    } else {
        let audio = new Audio ('sounds/wrong.mp3');
        audio.play();
        $('body').addClass('game-over');
        setTimeout(() => {
            $('body').removeClass('game-over');
        }, 200);
        $('h1').text('Game Over, Press Any Key to Restart');
        startOver();
    } 
}


const startOver = () => {
    gamePattern = [];
    userClickedPattern = [];
    level = 0
    started = false;
} 

