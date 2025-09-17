// import React from "react";
// import "./Header.css";

// function Header() {
//   return (
//     <header className="header">
//       {/* Left Section (Logo + Location) */}
//       <div className="header__left">
//         {/* Logo */}
//         <a href="/">
//           <img
//             src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
//             alt="amazon logo"
//             className="header__logo"
//           />
//         </a>

//         {/* Delivery Location */}
//         <div className="header__location">
//           <span className="header__locationIcon">📍</span>
//           <div>
//             <p>Delivering to</p>
//             <span>Ethiopia</span>
//           </div>
//         </div>
//       </div>

//       {/* Middle Section (Search Bar) */}
//       <div className="header__search">
//         <select className="header__searchCategory">
//           <option>All</option>
//           <option>Electronics</option>
//           <option>Books</option>
//           <option>Fashion</option>
//         </select>
//         <input type="text" placeholder="Search Amazon" />
//         <button className="header__searchButton">🔍</button>
//       </div>

//       {/* Right Section (Nav Options) */}
//       <div className="header__right">
//         <div className="header__option">
//           <span>Hello, sign in</span>
//           <span className="header__optionBold">Account & Lists</span>
//         </div>
//         <div className="header__option">
//           <span>Returns</span>
//           <span className="header__optionBold">& Orders</span>
//         </div>
//         <div className="header__cart">
//           🛒 <span className="header__cartCount">0</span>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Header;
import "../Header/Header.css";

// MUI Icons
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";


function Header() {
  return (
    <header className="header">
      {/* Left Section (Logo + Location) */}
      <div className="header__left">
        {/* Logo */}
        <a href="/">
          <img
            src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
            alt="amazon logo"
            className="header__logo"
          />
        </a>

        {/* Delivery Location */}
        <div className="header__location">
          <LocationOnIcon className="header__locationIcon" />
          <div>
            <p>Delivering to</p>
            <span>Ethiopia</span>
          </div>
        </div>
      </div>

      {/* Middle Section (Search Bar) */}
      <div className="header__search">
        <select className="header__searchCategory">
          <option>All</option>
          <option>Electronics</option>
          <option>Books</option>
          <option>Fashion</option>
        </select>
        <input type="text" placeholder="Search Amazon" />
        <button className="header__searchButton">
          <SearchIcon />
        </button>
      </div>

      {/* Right Section (Nav Options) */}
      {/* Language Selector */}
      <div className="header__language">
        <img
          src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg"
          alt="US Flag"
          className="header__flag"
        />
        <span>EN</span>
        <ArrowDropDownIcon fontSize="small" />
      </div>

      <div className="header__right">
        <div className="header__option">
          <span>Hello, sign in</span>
          <span className="header__optionBold">Account & Lists</span>
        </div>
        <div className="header__option">
          <span>Returns</span>
          <span className="header__optionBold">& Orders</span>
        </div>
        <div className="header__cart">
          <ShoppingCartIcon />
          <span className="header__cartCount">0</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
