import ProductCard from "./components/ProductCard";
import "./App.css";
import productscard from "./data";
import { useState, useEffect } from "react";

function App() {
  // Theme state: "dark" or "light"
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    // Apply theme class to document.body for global styling
    document.body.className = theme;
  }, [theme]);

  // Get all unique brands safely
  const allBrands = ["All", ...new Set(productscard.map((p) => p.brand).filter(Boolean))];

  // Cart & Wishlist state
  const [cartItems, setCartItems] = useState(()=>{
  //store the data inlocal
    const savedCart= localStorage.getItem("techstore-cart");

    if(savedCart){
      // convert the string value to arrays value because of  the data type is  arrays or numbers
      //try catch block which handle the exception handling
      try{
        return JSON.parse(savedCart);
      }
      catch(error){
        console.log("problem!!",error);
      return [];
      }
    }
    else{
      return [];
    }

  });

  useEffect(()=>{

    localStorage.setItem("techstore-cart",JSON.stringify(cartItems));

  },[cartItems]);



  const [wishlist, setWishlist] = useState(()=>{
    const savewhishlist=localStorage.getItem("mywhislist");

    if(savewhishlist){
      try{
        return JSON.parse(savewhishlist);
      }
      catch(error){
        console.log("problem!!",error);
        return [];
      }
    }
    else{
      return [];
    }

  });

  useEffect(()=>{
    localStorage.setItem("mywhislist",JSON.stringify(wishlist));
  },[wishlist]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("");

  // Auth state
  const [user, setUser] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  function handleLogin(e) {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      // Create user greeting name based on email
      const namePart = loginEmail.split("@")[0];
      const displayName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
      setUser({ name: displayName });
      setIsLoginOpen(false);
      setLoginEmail("");
      setLoginPassword("");
    } else {
      alert("Please fill in email and password.");
    }
  }

  function handleLogout() {
    setUser(null);
  }

  function addToCart(product) {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  }

  function removeFromCart(productId) {
    const existingItem = cartItems.find((item) => item.id === productId);
    if (!existingItem) return;

    if (existingItem.quantity === 1) {
      setCartItems(cartItems.filter((item) => item.id !== productId));
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    }
  }

  function clearFromCart(productId) {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  }

  function toggleWishlist(productId) {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter((id) => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  }

  // Calculate totals
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  // Filter products based on search term & brand selection
  let filteredProducts = productscard.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand =
      selectedBrand === "All" || product.brand === selectedBrand;
    return matchesSearch && matchesBrand;
  });

  // Sort products
  if (sortBy === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className={`app ${theme}`}>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            <span className="logo-icon">◆</span>
            TechStore
          </a>

          <ul className="nav-links">
            <li>
              <a href="#products" className="nav-link">
                Products
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Deals
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                About
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            {/* Theme Toggle Button */}
            <button className="nav-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            <button className="nav-btn wishlist-toggle-btn" onClick={() => setIsWishlistOpen(true)}>
              ❤️ <span className="action-label">Wishlist</span>
              {wishlist.length > 0 && <span className="action-count">{wishlist.length}</span>}
            </button>
            <button className="nav-btn cart-toggle-btn primary" onClick={() => setIsCartOpen(true)}>
              🛒 <span className="action-label">Cart</span>
              {cartCount > 0 && <span className="action-count">{cartCount}</span>}
            </button>

            {/* Auth Buttons */}
            {user ? (
              <div className="user-profile">
                <span className="user-name">Hi, {user.name}</span>
                <button className="nav-btn logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <button className="nav-btn signin-btn" onClick={() => setIsLoginOpen(true)}>
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">New Arrivals 2025</p>
          <h1 className="hero-title">
            The Future of Tech
            <br />
            <span className="hero-highlight">Is Here.</span>
          </h1>
          <p className="hero-description">
            Discover the latest in premium technology. From powerful computers
            to cutting-edge smartphones, find everything you need in one place.
          </p>

          <div className="hero-cta">
            <a href="#products" className="btn-primary" style={{ textDecoration: "none" }}>
              Explore Products
            </a>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Happy Customers</span>
          </div>

          <div className="stat">
            <span className="stat-number">200+</span>
            <span className="stat-label">Premium Products</span>
          </div>

          <div className="stat">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Customer Support</span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section" id="products">
        <div className="section-header">
          <h2 className="section-title">Best Sellers</h2>
          <p className="section-subtitle">
            Our most popular products loved by customers
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="filter-controls">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search products, brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="brand-filters">
            {allBrands.map((brand) => (
              <button
                key={brand}
                className={`brand-capsule ${selectedBrand === brand ? "active" : ""}`}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand}
              </button>
            ))}
          </div>

          <div className="sort-box">
            <span className="sort-icon">⇅</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="">Sort by: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((productdata) => (
              <ProductCard
                key={productdata.id}
                id={productdata.id}
                image={productdata.image}
                name={productdata.name}
                price={productdata.price}
                originalPrice={productdata.originalPrice}
                discount={productdata.discount}
                rating={productdata.rating}
                isBestSeller={productdata.isBestSeller}
                isWishlisted={wishlist.includes(productdata.id)}
                onAddToCart={() => addToCart(productdata)}
                onToggleWishlist={() => toggleWishlist(productdata.id)}
              />
            ))
          ) : (
            <div className="no-products">
              <span className="no-products-icon">🔍</span>
              <h3>No products found</h3>
              <p>Try checking your spelling or adjusting your brand filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Cart Drawer */}
      <div className={`drawer-overlay ${isCartOpen ? "open" : ""}`} onClick={() => setIsCartOpen(false)}>
        <div className="drawer" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <h3>Shopping Cart ({cartCount})</h3>
            <button className="close-btn" onClick={() => setIsCartOpen(false)}>✕</button>
          </div>

          <div className="drawer-content">
            {cartItems.length === 0 ? (
              <div className="empty-drawer">
                <span className="empty-icon">🛒</span>
                <p>Your cart is empty</p>
                <button className="btn-primary" onClick={() => setIsCartOpen(false)}>Shop Now</button>
              </div>
            ) : (
              <div className="drawer-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="drawer-item">
                    <img src={item.image} alt={item.name} className="drawer-item-img" />
                    <div className="drawer-item-details">
                      <h4 className="drawer-item-name">{item.name}</h4>
                      <div className="drawer-item-price">₹ {item.price.toLocaleString("en-IN")}</div>
                      <div className="drawer-item-qty-row">
                        <button className="qty-btn" onClick={() => removeFromCart(item.id)}>-</button>
                        <span className="qty-val">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => addToCart(item)}>+</button>
                        <button className="delete-btn" onClick={() => clearFromCart(item.id)} aria-label="Remove item">
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="drawer-footer">
              <div className="subtotal-row">
                <span>Subtotal ({cartCount} {cartCount === 1 ? "item" : "items"})</span>
                <span className="subtotal-price">₹ {cartTotal.toLocaleString("en-IN")}</span>
              </div>
              <button className="checkout-btn btn-primary" onClick={() => alert("Checkout function is not implemented in this demo.")}>
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Wishlist Drawer */}
      <div className={`drawer-overlay ${isWishlistOpen ? "open" : ""}`} onClick={() => setIsWishlistOpen(false)}>
        <div className="drawer" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <h3>My Wishlist ({wishlist.length})</h3>
            <button className="close-btn" onClick={() => setIsWishlistOpen(false)}>✕</button>
          </div>

          <div className="drawer-content">
            {wishlist.length === 0 ? (
              <div className="empty-drawer">
                <span className="empty-icon">❤️</span>
                <p>Your wishlist is empty</p>
                <button className="btn-primary" onClick={() => setIsWishlistOpen(false)}>Browse Products</button>
              </div>
            ) : (
              <div className="drawer-items">
                {productscard
                  .filter((p) => wishlist.includes(p.id))
                  .map((item) => (
                    <div key={item.id} className="drawer-item">
                      <img src={item.image} alt={item.name} className="drawer-item-img" />
                      <div className="drawer-item-details">
                        <h4 className="drawer-item-name">{item.name}</h4>
                        <div className="drawer-item-price">₹ {item.price.toLocaleString("en-IN")}</div>
                        <div className="drawer-item-actions">
                          <button
                            className="add-to-cart-btn btn-primary"
                            onClick={() => {
                              addToCart(item);
                              setIsWishlistOpen(false);
                              setIsCartOpen(true);
                            }}
                          >
                            Add to Cart
                          </button>
                          <button className="remove-wishlist-btn" onClick={() => toggleWishlist(item.id)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="modal-overlay" onClick={() => setIsLoginOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Sign In to TechStore</h3>
              <button className="close-btn" onClick={() => setIsLoginOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleLogin} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter email (e.g. abhishek@domain.com)"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <button type="submit" className="login-btn-submit btn-primary">
                Sign In
              </button>
            </form>
            <div className="modal-footer">
              <p>Demo Credentials: Use any email and password to log in.</p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 TechStore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;