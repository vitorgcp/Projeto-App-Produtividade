import { Check, Touchpad } from 'lucide-react';
import './HabitCard.css';

export default function HabitCard({ icon: Icon, title, description, onAction }) {
    return (
        <div className="habit-card">
            <div className="habit-icon-wrapper">
                {Icon && <Icon size={24} color="#4b5563" />}
            </div>

            <div className="habit-content">
                <h3 className="habit-title">{title}</h3>
                <p className="habit-description">{description}</p>
            </div>

            <button className="habit-action-btn" onClick={onAction}>
                <Check size={28} color="#fff" />
            </button>
        </div>
    );
}
