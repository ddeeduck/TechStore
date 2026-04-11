function Footer() {
    return (
      <footer className="bg-light p-4 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <span className="h5">TechStore</span>
              <p>Your trusted destination for premium electronics.</p>
            </div>
            <div className="col-md-2">
              <h6>Quick Links</h6>
              <ul className="list-unstyled">
                <li><a href="#" className="text-decoration-none">Products</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6>Contact</h6>
              <p>support@techstore.com</p>
            </div>
          </div>
        </div>
      </footer>
    );
  }
  
  export default Footer;