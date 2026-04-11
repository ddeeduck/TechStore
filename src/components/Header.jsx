function Header() {
    return (
      <header className="bg-dark text-white p-3">
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <span className="h4">TechStore</span>
          </div>
          <ul className="nav">
            <li className="nav-item"><a className="nav-link text-white" href="#">Products</a></li>
            <li className="nav-item"><a className="nav-link text-white" href="#">Categories</a></li>
            <li className="nav-item"><a className="nav-link text-white" href="#">Deals</a></li>
            <li className="nav-item"><a className="nav-link text-white" href="#">About</a></li>
          </ul>
          <div>
            <button className="btn btn-outline-light me-2"><i className="bi bi-search"></i></button>
            <button className="btn btn-primary"><i className="bi bi-cart2"></i></button>
          </div>
        </div>
      </header>
    );
  }
  
  export default Header;