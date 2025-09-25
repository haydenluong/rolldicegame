function rollDice(){

  // get values -> create arrays to store values and images -> loop to generate random number -> push values and images 
  const numberofDice = document.getElementById('input').value;
  const diceResult = document.getElementById("result");
  const pictures = document.getElementById("pics");
  const values = [];
  const images = [];

  for (let i=0; i < numberofDice; i++) {
    const value = Math.floor(Math.random() * 6) + 1; 
    values.push(value); 
    images.push(`<img src=images/dice${value}.png>`); 
    // backticks instead of quotes 
  }

    diceResult.textContent = `The result is: ${values.join(`, `)}`; 
    pictures.innerHTML = images.join('');
}