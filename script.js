let humanScore = 0
let computerScore = 0

function getComputerChoice() {
    let randomChoice = Math.floor(Math.random() * 3)
    let output = ''
    switch(randomChoice) {
        case 0:
            output = "Rock"
            break;
        case 1:
            output = "Paper"
            break;
        case 2:
            output = "Scissors"
            break;
    }
    return output
}

function getHumanChoice() {
    let humanChoice = parseInt(prompt("[0 = Rock]  [1 = Paper]  [2 = Scissors]"))
    let output = ''
    switch(humanChoice) {
        case 0:
            output = "Rock"
            break;
        case 1:
            output = "Paper"
            break;
        case 2:
            output = "Scissors"
            break;
    }
    return output
}

function playRound() {
    let computer = getComputerChoice()
    let player = getHumanChoice()

    if(computer === "Rock" && player === "Rock") { console.log(`${computer} v.s ${player} = DRAW!`); console.log(`SCORE: Player: ${humanScore} || Computer: ${computerScore}`)}
    else if(computer === "Rock" && player === "Paper") { humanScore += 1; console.log(`${computer} v.s ${player} = PLAYER WINS!`); console.log(`SCORE: Player: ${humanScore} || Computer: ${computerScore}`)}
    else if(computer === "Rock" && player === "Scissors") { computerScore += 1; console.log(`${computer} v.s ${player} = COMPUTER WINS!`); console.log(`SCORE: Player: ${humanScore} || Computer: ${computerScore}`)}

    else if(computer === "Paper" && player === "Rock") { computerScore += 1; console.log(`${computer} v.s ${player} = COMPUTER WINS!`); console.log(`SCORE: Player: ${humanScore} || Computer: ${computerScore}`)}
    else if(computer === "Paper" && player === "Paper") { console.log(`${computer} v.s ${player} = DRAW!`); console.log(`SCORE: Player: ${humanScore} || Computer: ${computerScore}`)}
    else if(computer === "Paper" && player === "Scissors") { humanScore += 1; console.log(`${computer} v.s ${player} = PLAYER WINS!`); console.log(`SCORE: Player: ${humanScore} || Computer: ${computerScore}`)}

    else if(computer === "Scissors" && player === "Rock") { humanScore += 1; console.log(`${computer} v.s ${player} = PLAYER WINS!`); console.log(`SCORE: Player: ${humanScore} || Computer: ${computerScore}`)}
    else if(computer === "Scissors" && player === "Paper") { computerScore += 1; console.log(`${computer} v.s ${player} = COMPUTER WINS!`); console.log(`SCORE: Player: ${humanScore} || Computer: ${computerScore}`)}
    else if(computer === "Scissors" && player === "Scissors") { console.log(`${computer} v.s ${player} = DRAW!`); console.log(`SCORE: Player: ${humanScore} || Computer: ${computerScore}`)}

}

function playGame() {
    for(let i = 1; i <= 5; i++){
        console.log(`Round: ${i}`)
        playRound()
    }
    if(computerScore > humanScore){
        console.log("Compter Wins!")
    }else if(computerScore < humanScore){
        console.log("Player Wins")
    } else(
        console.log("Its a Draw!")
    )
}

playGame()