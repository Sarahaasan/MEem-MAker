
import icon from "../assets/images/Header.svg"

export default function Header() {
    return (
        <header className="header">
            <img 
                src={icon} 
            />
            <h1>Meme Generator</h1>
        </header>
    )
}
