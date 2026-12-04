
function CartaoIndicador({ titulo, valor, icone, cor, descricao }) {
    return (
        <div className="cartao-indicador">
            <div className={`indicador-icone ${cor}`}>
                {icone}
            </div>

            <div className="indicador-info">
                <span>{titulo}</span>
                <h2>{valor}</h2>
                <small>{descricao}</small>
            </div>
        </div>
    )
}

export default CartaoIndicador
