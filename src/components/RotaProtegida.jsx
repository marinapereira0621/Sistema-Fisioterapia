
import { Navigate, Outlet } from 'react-router-dom'

function RotaProtegida({ sessao, carregando }) {
    if (carregando) {
        return <div className="carregando">Carregando sistema...</div>
    }

    return sessao
        ? <Outlet />
        : <Navigate to="/" replace />
}

export default RotaProtegida
