import "./LowerHeader.css";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

function LowerHeader() {
  return (
    <nav className="navbar">
      {/* Left - Menu Icon + All */}
      <div className="navbar__menu">
        <MenuIcon />
        <span>All</span>
      </div>

      {/* Middle Links */}
      <div className="navbar__links">
        <Link to="/haul">Back to School</Link>
        <Link to="/prime-deals">Deals Store</Link>
        <Link to="/medical">Books</Link>
        <Link to="/luxury">Kindle Books</Link>
        <Link to="/bestsellers">Buy Again</Link>
        <Link to="/new-releases">New Releases</Link>
        <Link to="/basics">Amazon Basics</Link>
        <Link to="/groceries">Off to University</Link>
        <Link to="/prime">Prime</Link>
        <Link to="/registry">Big Deals coming soon</Link>
        <Link to="/customer-service">Customer Service</Link>
      </div>

      {/* Right - Promo */}
      {/* <div className="navbar__promo">
        <span>Prime Big Deal Days is October 7-8</span>
      </div> */}
    </nav>
  );
}

export default LowerHeader;

