var list = document.querySelectorAll('img');

//list[0] = img of user 1
//list[1] = img of user 2


//1, 2, 3, 4, 5, 6
//0 to 1
//0.1 * 6 = 0.6 = 0 + 1 = 1
//0.4 * 6 = 2.4 = 2 + 1 = 3
//0.9 * 6 = 5.4 = 5 + 1 = 6

const first = Math.floor(Math.random()*6) + 1;
const imageFirst = 'assets/dice'+first+'.png';
list[0].setAttribute('src', imageFirst);

const second = Math.floor(Math.random() * 6) + 1;
const imageSecond = 'assets/dice'+second+'.png';
list[1].setAttribute('src', imageSecond);

if (first> second) {
    document.querySelector('h1').innerHTML = "The winner is User 1";
}
else if(first < second) {
    document.querySelector('h1').innerHTML = "The winner is User 2";
}
else {
    document.querySelector('h1').innerHTML = "It is a tie/draw!!";
}