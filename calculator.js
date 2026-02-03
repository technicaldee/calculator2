const screen = document.getElementById("screen");

function buttonPress(value){
  if(value == 'c'){
    screen.innerText = ''
    return
  }

  //watch for if value is =, then run eval
  if(value == "="){
    const answer = eval(screen.innerText)
    screen.innerText = answer
    return
  }

  screen.innerText = screen.innerText + String(value);
  //12
}