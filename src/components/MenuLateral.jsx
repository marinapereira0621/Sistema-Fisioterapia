
import { NavLink, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard,
    Users,
    UserRound,
    LogOut,
    HeartPulse
} from 'lucide-react'

import { supabase } from '../supabase'

function MenuLateral() {
    const navegar = useNavigate()

    async function sair() {
        const { error } = await supabase.auth.signOut()

        if (error) {
            alert('Não foi possível sair do sistema.')
        } else {
            navegar('/')
        }
    }

    return (
        <aside className="menu-lateral">
            <div className="menu-identificacao">
                <span>MENU PRINCIPAL</span>
            </div>

            <NavLink to="/dashboard">
                <LayoutDashboard size={19} />
                Dashboard
            </NavLink>

            <NavLink to="/pacientes">
                <Users size={19} />
                Pacientes
            </NavLink>

            <NavLink to="/fisioterapeutas">
                <UserRound size={19} />
                Fisioterapeutas
            </NavLink>

            <div className="menu-destaque">
                <HeartPulse size={22} />
                <div>
                    <strong>VittaCare</strong>
                    <small>Cuidando do movimento</small>
                </div>
            </div>

            <button className="botao-sair" onClick={sair}>
                <LogOut size={19} />
                Sair do sistema
            </button>
        </aside>
    )
}

export default MenuLateral
