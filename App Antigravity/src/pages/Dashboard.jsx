import Layout from '../components/Layout';

export default function Dashboard() {
    return (
        <Layout>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '800' }}>Dashboard</h1>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e5e7eb' }}></div>
            </header>

            {/* Calendário Semanal Placeholder */}
            <section style={{ marginBottom: '24px' }}>
                <div style={{
                    height: '100px',
                    backgroundColor: '#f3f4f6',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#9ca3af',
                    fontWeight: '500'
                }}>
                    Calendário Semanal
                </div>
            </section>

            {/* Estatísticas Placeholder */}
            <section style={{ marginBottom: '24px' }}>
                <div style={{
                    height: '200px',
                    backgroundColor: '#1a1a1a',
                    borderRadius: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: '600'
                }}>
                    Estatísticas
                </div>
            </section>

            {/* Gasto de Calorias Placeholder */}
            <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{
                    height: '120px',
                    backgroundColor: '#f3f4f6',
                    borderRadius: '16px',
                    padding: '16px'
                }}>
                    <span style={{ color: '#6b7280', fontSize: '14px' }}>Calorias</span>
                </div>
                <div style={{
                    height: '120px',
                    backgroundColor: '#f3f4f6',
                    borderRadius: '16px',
                    padding: '16px'
                }}>
                    <span style={{ color: '#6b7280', fontSize: '14px' }}>Peso</span>
                </div>
            </section>

        </Layout>
    );
}
