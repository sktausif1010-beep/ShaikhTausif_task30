import { useNavigate } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
    const navigate = useNavigate();
    return (
    <footer className="footer">
        <p>&copy; 2024 Upskill Mafia. All rights reserved.</p>
        <button className="footer-btn" onClick={() => {
            alert("Clicked");
            navigate("/signup");}}>
                Register for free
        </button>
    </footer>
  );
}
export default Footer;