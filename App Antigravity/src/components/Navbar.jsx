import { NavLink } from 'react-router-dom';
import { Home, ClipboardList, Activity, Utensils, Settings } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Home size={24} />
                <span>Home</span>
            </NavLink>
            <NavLink to="/realizacoes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <ClipboardList size={24} />
                <span>Realizações</span>
            </NavLink>
            <NavLink to="/exercises" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Activity size={24} />
                <span>Exercícios</span>
            </NavLink>
            <NavLink to="/nutrition" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Utensils size={24} />
                <span>Nutrição</span>
            </NavLink>
            <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Settings size={24} />
                <span>Config</span>
            </NavLink>
        </nav>
    );
}
