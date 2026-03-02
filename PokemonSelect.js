let selectElement = document.getElementById('pokemonSelect');
fetch('/pokedex.txt') // The path to your text file
  .then(response => response.text()) // Parses the response as plain text
  .then(text => {
    var pokemon = text.split("\n");
    console.log(pokemon);
    pokemon.forEach(element => {
            var splitLine = element.split('\t')
            var num = splitLine[0];
            var name = splitLine[1];
            const option = document.createElement('option');
            option.value = num;
            option.text = name;
            selectElement.appendChild(option);
    });
  })
  .catch(error => {
    console.error('Error fetching the file:', error); // Handle any errors during the fetch
  });

var selectBox = document.getElementById('pokemonSelect');
    var theImg = document.getElementById('pokemonGif');
    
    selectBox.addEventListener('change', function() {
        theImg.src = '/pokemon/' + this.options[this.selectedIndex].text.toLowerCase() + '.gif';
    }, false);
