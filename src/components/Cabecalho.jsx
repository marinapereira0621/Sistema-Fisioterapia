
import { Activity, Bell, Search } from 'lucide-react'

function Cabecalho() {
    return (
        <header className="cabecalho">
            <div className="marca">
                <div className="marca-icone">
                    <Activity size={24} />
                </div>

                <div>
                    <h2>VittaCare</h2>
                    <span>Clínica de Fisioterapia</span>
                </div>
            </div>

            <div className="cabecalho-direita">
                <div className="busca-topo">
                    <Search size={17} />
                    <span>Gestão da clínica</span>
                </div>

                <button className="notificacao">
                    <Bell size={20} />
                    <span></span>
                </button>

                <div className="perfil">
                    <div className="perfil-avatar">AD</div>
                    <div>
                        <strong>Administrador</strong>
                        <small>Gestor da clínica</small>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Cabecalho
