import AccessibilityTools from "../AccessibilityTools";
import Logo from "./Logo";
import Promo from "./Promo";
import SearchBar from "./SearchBar";

function NavBar() {
  return (
    <nav className="navbar2">
      <div className="container d-flex justify-content-between align-items-start pt-2">
        <Logo />
        <SearchBar />
        <Promo />
      </div>
      <AccessibilityTools />
    </nav>
  );
}

export default NavBar;
