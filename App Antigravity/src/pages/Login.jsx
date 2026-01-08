import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { loginGoogle, loginEmailPassword } = useAuth();
    const navigate = useNavigate();

    async function handleGoogleLogin() {
        try {
            setError('');
            setLoading(true);
            await loginGoogle();
            navigate('/');
        } catch (err) {
            setError('Falha ao entrar com Google: ' + err.message);
            setLoading(false);
        }
    }

    async function handleEmailLogin(e) {
        e.preventDefault();
        try {
            setError('');
            setLoading(true);
            await loginEmailPassword(email, password);
            navigate('/');
        } catch (err) {
            setError('Falha ao entrar: ' + err.message);
            setLoading(false);
        }
    }

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '24px',
            maxWidth: '400px',
            margin: '0 auto',
            backgroundColor: '#ffffff',
        }}>
            <h1 style={{
                fontSize: '32px',
                fontWeight: '800',
                marginBottom: '8px',
                textAlign: 'center',
                color: '#1a1a1a'
            }}>
                Bem-vindo
            </h1>

            <p style={{
                textAlign: 'center',
                color: '#6b7280',
                marginBottom: '32px'
            }}>
                Entre para continuar sua jornada
            </p>

            {error && <div style={{
                color: '#ef4444',
                backgroundColor: '#fee2e2',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '16px',
                fontSize: '14px'
            }}>{error}</div>}

            <form onSubmit={handleEmailLogin} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                    type="password"
                    placeholder="Senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <div style={{ marginTop: '16px' }}>
                    <Button type="submit" variant="secondary">
                        {loading ? 'Carregando...' : 'Entrar com Email'}
                    </Button>
                </div>
            </form>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                margin: '24px 0',
                color: '#9ca3af',
                fontSize: '14px'
            }}>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }}></div>
                <span style={{ padding: '0 16px' }}>ou</span>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }}></div>
            </div>

            <Button onClick={handleGoogleLogin}>
                Entrar com Google
            </Button>

            <div style={{ marginTop: '24px', textAlign: 'center' }}>
                <a href="#" onClick={(e) => { e.preventDefault(); alert('Em breve: Criar conta'); }} style={{
                    color: '#1a1a1a',
                    fontSize: '14px',
                    fontWeight: '600',
                    textDecoration: 'none'
                }}>
                    Criar Conta
                </a>
            </div>
        </div>
    );
}
