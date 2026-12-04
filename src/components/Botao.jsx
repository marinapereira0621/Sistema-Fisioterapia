
function Botao({ children, onClick, tipo = 'button', variante = '' }) {
    return (
        <button
            type={tipo}
            className={`botao ${variante}`}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Botao
