const Header = () => {
    return (
      <header className="site-header">
        <nav className="nav-bar">
          <a href="/" className="header-title">Castillo Prints</a>
  
          <div className="nav-links">
            <a href="/">Home</a>
            <a href="/products">Products</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </div>
  
          <div className="nav-actions">
            <div className="nav-cart">
              <a href="/cart">Cart</a>
            </div>
            <div className="nav-user">
              <a href="/login">Login</a>
              <a href="/register">Register</a>
            </div>
          </div>
        </nav>
      </header>
    );
  };
  
  export default Header;