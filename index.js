async function fetchname(){
    try{
        const pokemonentered = document.getElementById('pokemonEntered').value.toLowerCase();
        const pokemon = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonentered}`);

            if(!pokemon.ok){
                throw new Error('enter a valid pokemon')
            }

            const data = await pokemon.json();
            console.log(data);
            const image = data.sprites.front_default;
            const imagedis = document.getElementById('imagedis');
            imagedis.src = image;

    }catch(error){
        console.error(error);
    }
}
front_default