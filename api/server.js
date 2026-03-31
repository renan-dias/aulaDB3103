export default function handler (request,response){
    const frases = [
        "Acredite no seu potêncial!",
        "Acredite nos seus sonhos!",
        "Vai tudo dar errado, e a culpa é sua!",
        "Vai tudo dar certo, senão vamos de F" 
    ];

    const fraseAleatoria = frases[Math.floor(random()*frases.length)];

    return response.status(200).json({
        frase: fraseAleatoria,
        timestamp: new Date().toISOString()
    });
}