import './Input.css';

export default function Input({ type = 'text', placeholder, value, onChange }) {
    return (
        <div className="input-wrapper">
            <input
                className="input-field"
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
        </div>
    );
}
