import './button.css'

function Button({ text, padding, color }) {
	return <button className={`btn ${color} btn-${padding}`}>{text}</button>
}

export default Button
