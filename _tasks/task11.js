var PlayOneChoice;
var PlayTwoChoice;
PlayOneChoice='Rock';
PlayTwoChoice='Scissors';
if(PlayOneChoice==='Rock' && PlayTwoChoice==='Scissors'){
    console.log(`the first player wins`);
}
else if(PlayOneChoice==='Scissors' && PlayTwoChoice==='Rock'){
    console.log(`the second player wins`);
}
else if(PlayOneChoice==='Scissors' && PlayTwoChoice==='Paper'){
    console.log(`the first player wins`);
}
else if(PlayOneChoice==='Paper' && PlayTwoChoice==='Scissors'){
    console.log(`the second player wins`);
}
else if(PlayOneChoice==='Paper' && PlayTwoChoice==='Rock'){
    console.log(`the first player wins`);
}
else if(PlayOneChoice==='Rock' && PlayTwoChoice==='Paper'){
    console.log(`the second player wins`);
}
else if(PlayOneChoice===PlayTwoChoice){
    console.log(`it is a tie`);
}
else{
    console.log(`not-found`);
}