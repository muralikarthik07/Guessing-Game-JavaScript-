alert("lets start the guessing game...............for rules enter 'rules'");
let random = Math.floor(Math.random()*100);
console.log(random);
let guess = prompt("enter your guess");
setTimeout(() => {
    while (true) {
        if(random == guess){
            alert("Hi!.............,thanks for guessing............,sir miru madam ahh!!!,ledha madam miru sir ahhhhhh!!!!,sare le ado okati have a nice day");
            break;
        }else if(guess == "rules"){
            alert("enter ok for rules");
            break;
        }
        else if(random > guess){
            guess = prompt("your guess is too small,try again");
        }else if(random < guess){
            guess =prompt("your guess is too big,try again");
        }else if(guess == "quit"){
            alert("quiting..............");
            break;
        }else {
            prompt("please enter correct form of answer");
            break;
        }
    }
}, 5000);

