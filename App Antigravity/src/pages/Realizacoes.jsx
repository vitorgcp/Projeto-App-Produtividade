import Layout from '../components/Layout';
import HabitCard from '../components/HabitCard';
import { Droplets, Footprints, BookOpen, Plus } from 'lucide-react';
import Button from '../components/Button';

export default function Realizacoes() {
    return (
        <Layout>
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px'
            }}>
                <h1 style={{ fontSize: '28px', fontWeight: '800' }}>Realizações</h1>
                <button style={{
                    backgroundColor: '#1a1a1a',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} onClick={() => console.log('Novo Hábito')}>
                    <Plus size={24} />
                </button>
            </header>

            <section style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a' }}>Hábitos</h2>
                    <span style={{ fontSize: '14px', color: '#9ca3af', fontWeight: '500' }}>3 de 5</span>
                </div>

                <HabitCard
                    title="Beber Água"
                    description="Meta: 3L / dia"
                    icon={Droplets}
                    onAction={() => console.log('Action: Água')}
                />
                <HabitCard
                    title="Caminhada Matinal"
                    description="Meta: 30 minutos"
                    icon={Footprints}
                    onAction={() => console.log('Action: Caminhada')}
                />
                <HabitCard
                    title="Leitura"
                    description="Capítulo 3 - Atomic Habits"
                    icon={BookOpen}
                    onAction={() => console.log('Action: Leitura')}
                />
            </section>

            <section>
                <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px', color: '#1a1a1a' }}>Tarefas</h2>
                <div style={{
                    backgroundColor: '#f9fafb',
                    borderRadius: '16px',
                    padding: '32px',
                    border: '2px dashed #e5e7eb',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px'
                }}>
                    <span style={{ color: '#9ca3af', fontSize: '14px', textAlign: 'center' }}>
                        Nenhuma tarefa pendente para hoje.
                    </span>
                    <Button variant="secondary" onClick={() => console.log('Nova Tarefa')}>
                        Adicionar Tarefa
                    </Button>
                </div>
            </section>
        </Layout>
    );
}
