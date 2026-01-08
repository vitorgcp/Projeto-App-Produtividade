import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
    const { currentUser } = useAuth(); // Agora usamos a segurança real

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            backgroundColor: '#ffffff',
        }}>
            <main style={{
                flex: 1,
                padding: '20px',
                // Se tiver usuário, deixa espaço para a barra. Se não, padding normal.
                paddingBottom: currentUser ? '90px' : '20px'
            }}>
                {children}
            </main>

            {/* Renderiza APENAS se tiver usuário logado */}
            {currentUser && <Navbar />}
        </div>
    );
}