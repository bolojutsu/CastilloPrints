const Header = () => {
    return (
        <header>
            <h1 className="header-title">Castillo Prints</h1>
            <nav className="nav-bar">
                <div className="nav-links">
                    <a href="">Home</a>
                    <a href="">Products</a>
                    <a href="">About</a>
                    <a href="">Contact</a>
                </div>
                <div className="nav-cart">
                    <a href="">Cart</a>
                </div>
                <div className="nav-user">
                    <a href="">Login</a>
                    <a href="">Register</a>
                </div>
            </nav>
        </header>
    );
}
export default Header;