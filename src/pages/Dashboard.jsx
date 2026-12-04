
import { useEffect, useState } from 'react'
import {
    Users,
    UserRound,
    CalendarCheck,
    TrendingUp,
    Clock,
    HeartPulse
} from 'lucide-react'

import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import { supabase } from '../supabase'

function Dashboard() {
    const [totalPacientes, setTotalPacientes] = useState(0)
    const [totalFisioterapeutas, setTotalFisioterapeutas] = useState(0)

    useEffect(() => {
        buscarDados()
    }, [])

    async function buscarDados() {
        const { count: pacientes, error: erroPacientes } = await supabase
            .from('pacientes')
            .select('*', { count: 'exact', head: true })

        const { count: fisioterapeutas, error: erroFisioterapeutas } =
            await supabase
                .from('fisioterapeutas')
                .select('*', { count: 'exact', head: true })

        if (!erroPacientes) {
            setTotalPacientes(pacientes || 0)
        }

        if (!erroFisioterapeutas) {
            setTotalFisioterapeutas(fisioterapeutas || 0)
        }
    }

    return (
        <PaginaLayout>
            <div className="boas-vindas">
                <div>
                    <span className="subtitulo">PAINEL DE CONTROLE</span>
                    <h1>Olá, administrador! 👋</h1>
                    <p>Acompanhe as atividades da sua clínica.</p>
                </div>

                <div className="data-atual">
                    <CalendarCheck size={18} />
                    <span>Gestão da clínica</span>
                </div>
            </div>

            <div className="grade-indicadores">
                <CartaoIndicador
                    titulo="Total de pacientes"
                    valor={totalPacientes}
                    icone={<Users size={24} />}
                    cor="indicador-verde"
                    descricao="Pacientes cadastrados"
                />

                <CartaoIndicador
                    titulo="Fisioterapeutas"
                    valor={totalFisioterapeutas}
                    icone={<UserRound size={24} />}
                    cor="indicador-lilas"
                    descricao="Profissionais cadastrados"
                />

                <CartaoIndicador
                    titulo="Atendimentos"
                    valor="0"
                    icone={<CalendarCheck size={24} />}
                    cor="indicador-azul"
                    descricao="Módulo não incluído no desafio"
                />

                <CartaoIndicador
                    titulo="Em tratamento"
                    valor={totalPacientes}
                    icone={<HeartPulse size={24} />}
                    cor="indicador-rosa"
                    descricao="Total de pacientes cadastrados"
                />
            </div>

            <div className="grade-dashboard">
                <div className="painel-dashboard painel-principal">
                    <div className="painel-titulo">
                        <div>
                            <h2>Visão geral</h2>
                            <p>Resumo das atividades da clínica</p>
                        </div>

                        <TrendingUp size={23} />
                    </div>

                    <div className="mensagem-dashboard">
                        <div className="mensagem-icone">
                            <HeartPulse size={30} />
                        </div>

                        <div>
                            <h3>Bem-vindo ao VittaCare!</h3>
                            <p>
                                Gerencie os pacientes e profissionais,
                                acompanhe os cadastros e organize as
                                informações da clínica em um só lugar.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="painel-dashboard painel-lateral">
                    <div className="painel-titulo">
                        <div>
                            <h2>Informações</h2>
                            <p>Resumo rápido</p>
                        </div>

                        <Clock size={22} />
                    </div>

                    <div className="informacao-item">
                        <span>Pacientes cadastrados</span>
                        <strong>{totalPacientes}</strong>
                    </div>

                    <div className="informacao-item">
                        <span>Profissionais ativos</span>
                        <strong>{totalFisioterapeutas}</strong>
                    </div>
                </div>
            </div>
        </PaginaLayout>
    )
}

export default Dashboard
