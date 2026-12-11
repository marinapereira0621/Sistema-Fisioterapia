
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity } from 'lucide-react'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import { supabase } from '../supabase'
import imagemLogin from '../imagens/sua-imagem.jpg'
import './Login.css'

function Login() {
    const navegar = useNavigate()
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function entrar(e) {
        e.preventDefault()
        setMensagem('')

        if (!email || !senha) {
            setMensagem('Preencha todos os campos!')
            return
        }

        setCarregando(true)

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password: senha
        })

        setCarregando(false)

        if (error) {
            setMensagem('E-mail ou senha incorretos!')
        } else {
            navegar('/dashboard')
        }
    }

    return (
        <div className="pagina-login">

            <div className="login-decoracao">
                <img
                    src={imagemLogin}
                    alt="Clínica de fisioterapia"
                    className="login-imagem"
                />

                <div className="login-conteudo-decoracao">
                    <div className="login-logo">
                        <Activity size={32} />
                    </div>

                    <h1>VittaCare</h1>

                    <h2>Movimento é qualidade de vida.</h2>

                    <p>
                        Cuidado, saúde e bem-estar para transformar
                        sua qualidade de vida.
                    </p>

                    <span>CLÍNICA DE FISIOTERAPIA</span>
                </div>
            </div>

            <div className="login-area">
                <form className="cartao-login" onSubmit={entrar}>

                    <span className="login-etiqueta">
                        ÁREA RESTRITA
                    </span>

                    <h2>Bem-vindo de volta!</h2>

                    <p>
                        Entre com seus dados para acessar o sistema.
                    </p>

                    <CampoTexto
                        label="E-mail"
                        tipo="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="seuemail@exemplo.com"
                    />

                    <CampoTexto
                        label="Senha"
                        tipo="password"
                        value={senha}
                        onChange={e => setSenha(e.target.value)}
                        placeholder="Digite sua senha"
                    />

                    {mensagem && (
                        <p className="mensagem-erro">{mensagem}</p>
                    )}

                    <Botao tipo="submit" disabled={carregando}>
                        {carregando ? 'Entrando...' : 'Entrar no sistema'}
                    </Botao>

                    <div className="login-rodape">
                        Sistema de Gestão VittaCare
                    </div>

                </form>
            </div>

        </div>
    )
}

export default Login
