const favMovie = "Chhava";

let guess = prompt("guess my favourite movie");

while ((guess != favMovie) && (guess !="quit")) {
    guess = prompt("Wrong guess. please try again");
}

if(guess == favMovie) {
    console.log("Congrats!!");
} else {
    console.log("You quit");
}