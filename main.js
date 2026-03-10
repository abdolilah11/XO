let turn = 'x';
let squares = []

function win() 
{
 for ( i = 1; i < 10; i++) 
 {
  squares[i] = document.getElementById('item' + i).innerHTML
 }
 if (squares[1] == squares[2] && squares[2] == squares[3] && squares[1] != '')
 {
  document.getElementById('item' + 1).style.background = "red"
  document.getElementById('item' + 2).style.background = "red"
  document.getElementById('item' + 3).style.background = "red"
 }
 else if (squares[4] == squares[5] && squares[5] == squares[6] && squares[4] != '')
 {
  document.getElementById('item' + 4).style.background = "red"
  document.getElementById('item' + 5).style.background = "red"
  document.getElementById('item' + 6).style.background = "red"
 }
 else if (squares[7] == squares[8] && squares[8] == squares[9] && squares[7] != '')
 {
  document.getElementById('item' + 7).style.background = "red"
  document.getElementById('item' + 8).style.background = "red"
  document.getElementById('item' + 9).style.background = "red"
 }
 else if (squares[1] == squares[5] && squares[5] == squares[9] && squares[1] != '')
 {
  document.getElementById('item' + 1).style.background = "red"
  document.getElementById('item' + 5).style.background = "red"
  document.getElementById('item' + 9).style.background = "red"
 }
 else if (squares[3] == squares[5] && squares[5] == squares[7] && squares[3] != '')
 {
  document.getElementById('item' + 3).style.background = "red"
  document.getElementById('item' + 5).style.background = "red"
  document.getElementById('item' + 7).style.background = "red"
 }
 else if (squares[3] == squares[6] && squares[6] == squares[9] && squares[3] != '')
 {
  document.getElementById('item' + 3).style.background = "red"
  document.getElementById('item' + 6).style.background = "red"
  document.getElementById('item' + 9).style.background = "red"
 }
 else if (squares[2] == squares[5] && squares[5] == squares[8] && squares[2] != '')
{
 document.getElementById('item' + 2).style.background = "red"
 document.getElementById('item' + 5).style.background = "red"
 document.getElementById('item' + 8).style.background = "red"
}
else if (squares[1] == squares[4] && squares[4] == squares[7] && squares[1] != '')
{
 document.getElementById('item' + 1).style.background = "red"
 document.getElementById('item' + 4).style.background = "red"
 document.getElementById('item' + 7).style.background = "red"
}
 
}

function add(id)
{
 box = document.getElementById(id)
 if (turn === 'x' && box.innerHTML === '')
 {
  box.innerHTML = 'x'
  turn = 'o'
 }
 else if (turn === 'o' && box.innerHTML === '') 
 {
  box.innerHTML = 'o'
  turn = 'x'
 }
 win()
}

function play() {
 for (i = 1; i < 10; i++) 
 {
  let box = document.getElementById('item' + i)
  box.innerHTML = ''
  box.style.background = 'blue'
 }
 turn = 'x'
}


