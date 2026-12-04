
import { useEffect, useState } from 'react'
import { Users, Plus, Trash2 } from 'lucide-react'

import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import { supabase } from '../supabase'

function Pacientes() {
    const [nome, setNome] = useState('')
    const [cpf, setCpf] = useState('')
    const [telefone, setTelefone] = useState('')
    const [email, setEmail] = useState('')

    const [pacientes, setPacientes] = useState([])
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        buscarPacientes()
    }, [])

    async function buscarPacientes() {
        setCarregando(true)

        const { data, error } = await supabase
            .from('pacientes')
            .select('*')
            .order('nome')

        if (error) {
            setMensagem('Erro ao carregar pacientes: ' + error.message)
        } else {
            setPacientes(data || [])
        }

        setCarregando(false)
    }

    async function cadastrarPaciente(e) {
        e.preventDefault()
        setMensagem('')

        if (!nome || !cpf || !telefone) {
            setMensagem('Preencha nome, CPF e telefone!')
            return
        }

        const { error } = await supabase
            .from('pacientes')
            .insert([{
                nome,
                cpf,
                telefone,
                email
            }])

        if (error) {
            setMensagem('Erro ao cadastrar: ' + error.message)
        } else {
            setNome('')
            setCpf('')
            setTelefone('')
            setEmail('')

            setMensagem('Paciente cadastrado com sucesso!')
            await buscarPacientes()
        }
    }

    async function excluirPaciente(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir este paciente?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('pacientes')
            .delete()
            .eq('id', id)

        if (error) {
            setMensagem('Erro ao excluir paciente: ' + error.message)
        } else {
            setMensagem('Paciente excluído com sucesso!')
            await buscarPacientes()
        }
    }

    return (
        <PaginaLayout>
            <div className="titulo-pagina">
                <div>
                    <span className="subtitulo">GERENCIAMENTO</span>
                    <h1>Pacientes</h1>
                    <p>Cadastre e organize os pacientes da clínica.</p>
                </div>

                <div className="titulo-icone">
                    <Users size={26} />
                </div>
            </div>

            <form className="painel-formulario" onSubmit={cadastrarPaciente}>
                <div className="formulario-cabecalho">
                    <div>
                        <h2>Novo paciente</h2>
                        <p>Preencha as informações para realizar o cadastro.</p>
                    </div>

                    <div className="formulario-icone">
                        <Plus size={21} />
                    </div>
                </div>

                <div className="grade-formulario">
                    <CampoTexto
                        label="Nome completo *"
                        value={nome}
                        onChange={e => setNome(e.target.value)}
                        placeholder="Nome do paciente"
                    />

                    <CampoTexto
                        label="CPF *"
                        value={cpf}
                        onChange={e => setCpf(e.target.value)}
                        placeholder="000.000.000-00"
                    />

                    <CampoTexto
                        label="Telefone *"
                        value={telefone}
                        onChange={e => setTelefone(e.target.value)}
                        placeholder="(00) 00000-0000"
                    />

                    <CampoTexto
                        label="E-mail"
                        tipo="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="email@exemplo.com"
                    />
                </div>

                <Botao tipo="submit">
                    <Plus size={17} />
                    Cadastrar paciente
                </Botao>

                {mensagem && <p className="mensagem">{mensagem}</p>}
            </form>

            <div className="painel-tabela">
                <div className="formulario-cabecalho">
                    <div>
                        <h2>Pacientes cadastrados</h2>
                        <p>Lista de pacientes registrados no sistema.</p>
                    </div>

                    <span className="contador">
                        {pacientes.length} registros
                    </span>
                </div>

                <div className="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>CPF</th>
                                <th>Telefone</th>
                                <th>E-mail</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {pacientes.map(paciente => (
                                <tr key={paciente.id}>
                                    <td>{paciente.nome}</td>
                                    <td>{paciente.cpf}</td>
                                    <td>{paciente.telefone}</td>
                                    <td>{paciente.email || '-'}</td>
                                    <td>
                                        <button
                                            type="button"
                                            className="botao-excluir"
                                            onClick={() => excluirPaciente(paciente.id)}
                                            title="Excluir paciente"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {!carregando && pacientes.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="tabela-vazia">
                                        Nenhum paciente cadastrado ainda.
                                    </td>
                                </tr>
                            )}

                            {carregando && (
                                <tr>
                                    <td colSpan="5" className="tabela-vazia">
                                        Carregando pacientes...
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </PaginaLayout>
    )
}

export default Pacientes
