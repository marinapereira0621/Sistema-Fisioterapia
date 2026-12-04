
import { useEffect, useState } from 'react'
import { UserRound, Plus, Trash2, Stethoscope } from 'lucide-react'

import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import { supabase } from '../supabase'

function Fisioterapeutas() {
    const [nome, setNome] = useState('')
    const [registro, setRegistro] = useState('')
    const [especialidade, setEspecialidade] = useState('')
    const [telefone, setTelefone] = useState('')

    const [fisioterapeutas, setFisioterapeutas] = useState([])
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        buscarFisioterapeutas()
    }, [])

    async function buscarFisioterapeutas() {
        setCarregando(true)

        const { data, error } = await supabase
            .from('fisioterapeutas')
            .select('*')
            .order('nome')

        if (error) {
            setMensagem('Erro ao carregar profissionais: ' + error.message)
        } else {
            setFisioterapeutas(data || [])
        }

        setCarregando(false)
    }

    async function cadastrarFisioterapeuta(e) {
        e.preventDefault()
        setMensagem('')

        if (!nome || !registro || !especialidade) {
            setMensagem('Preencha os campos obrigatórios!')
            return
        }

        const { error } = await supabase
            .from('fisioterapeutas')
            .insert([{
                nome,
                registro,
                especialidade,
                telefone
            }])

        if (error) {
            setMensagem('Erro ao cadastrar: ' + error.message)
        } else {
            setNome('')
            setRegistro('')
            setEspecialidade('')
            setTelefone('')

            setMensagem('Fisioterapeuta cadastrado com sucesso!')
            await buscarFisioterapeutas()
        }
    }

    async function excluirFisioterapeuta(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir este profissional?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('fisioterapeutas')
            .delete()
            .eq('id', id)

        if (error) {
            setMensagem('Erro ao excluir profissional: ' + error.message)
        } else {
            setMensagem('Fisioterapeuta excluído com sucesso!')
            await buscarFisioterapeutas()
        }
    }

    return (
        <PaginaLayout>
            <div className="titulo-pagina">
                <div>
                    <span className="subtitulo">EQUIPE PROFISSIONAL</span>
                    <h1>Fisioterapeutas</h1>
                    <p>Gerencie os profissionais da clínica.</p>
                </div>

                <div className="titulo-icone lilas">
                    <Stethoscope size={26} />
                </div>
            </div>

            <form
                className="painel-formulario"
                onSubmit={cadastrarFisioterapeuta}
            >
                <div className="formulario-cabecalho">
                    <div>
                        <h2>Novo fisioterapeuta</h2>
                        <p>Adicione um profissional à equipe.</p>
                    </div>

                    <div className="formulario-icone lilas">
                        <Plus size={21} />
                    </div>
                </div>

                <div className="grade-formulario">
                    <CampoTexto
                        label="Nome completo *"
                        value={nome}
                        onChange={e => setNome(e.target.value)}
                        placeholder="Nome do profissional"
                    />

                    <CampoTexto
                        label="Registro profissional (CREFITO) *"
                        value={registro}
                        onChange={e => setRegistro(e.target.value)}
                        placeholder="Número do registro"
                    />

                    <CampoTexto
                        label="Especialidade *"
                        value={especialidade}
                        onChange={e => setEspecialidade(e.target.value)}
                        placeholder="Ex.: Fisioterapia ortopédica"
                    />

                    <CampoTexto
                        label="Telefone"
                        value={telefone}
                        onChange={e => setTelefone(e.target.value)}
                        placeholder="(00) 00000-0000"
                    />
                </div>

                <Botao tipo="submit">
                    <Plus size={17} />
                    Cadastrar profissional
                </Botao>

                {mensagem && <p className="mensagem">{mensagem}</p>}
            </form>

            <div className="painel-tabela">
                <div className="formulario-cabecalho">
                    <div>
                        <h2>Equipe cadastrada</h2>
                        <p>Profissionais registrados na clínica.</p>
                    </div>

                    <span className="contador lilas">
                        {fisioterapeutas.length} profissionais
                    </span>
                </div>

                <div className="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>CREFITO</th>
                                <th>Especialidade</th>
                                <th>Telefone</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {fisioterapeutas.map(item => (
                                <tr key={item.id}>
                                    <td>{item.nome}</td>
                                    <td>{item.registro}</td>
                                    <td>{item.especialidade}</td>
                                    <td>{item.telefone || '-'}</td>
                                    <td>
                                        <button
                                            type="button"
                                            className="botao-excluir"
                                            onClick={() => excluirFisioterapeuta(item.id)}
                                            title="Excluir profissional"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {!carregando && fisioterapeutas.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="tabela-vazia">
                                        Nenhum profissional cadastrado ainda.
                                    </td>
                                </tr>
                            )}

                            {carregando && (
                                <tr>
                                    <td colSpan="5" className="tabela-vazia">
                                        Carregando profissionais...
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

export default Fisioterapeutas
