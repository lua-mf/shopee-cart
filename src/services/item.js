//criar item com subtotal certo
async function createItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subtotal: () => price * quantity
    }
}

export default createItem // export default só pode exportar uma única funcionalidade por arquivo e no import pode ser usado qualquer nome