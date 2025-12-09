// const gifts = ['car','doll#arm','ball','#train']
const gifts = ['#broken', '#rusty']k
// const gifts = []
function filterGifts(gifts) {
    const caracter = '#' 
    let presents = []
    // const presents = gifts.filter((gift) => !gift.includes(caracter))
    for( let gift of gifts ) {
        if (!gift.includes(caracter)) {
            presents.push(gift)
        }
    }
    return [...presents]
}

console.log(filterGifts(gifts))