// App.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

const App = () => {
  // Car Data - 24 ta mashina
  const carData = [
    {
      id: 1,
      brand: "BMW",
      model: "M4 Competition",
      year: 2024,
      price: 85000,
      horsepower: 503,
      engine: "3.0L Twin-Turbo I6",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 290,
      mileage: 0,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&auto=format",
      description: "The BMW M4 Competition combines luxury with outstanding performance. Its 3.0L twin-turbo engine delivers exhilarating power."
    },
    {
      id: 2,
      brand: "Mercedes",
      model: "AMG GT 63 S",
      year: 2024,
      price: 95000,
      horsepower: 630,
      engine: "4.0L V8 Biturbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 315,
      mileage: 0,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format",
      description: "Mercedes-AMG GT 63 S is a true sports car with 4 doors. Its V8 engine produces 630 horsepower."
    },
    {
      id: 3,
      brand: "Audi",
      model: "RS e-tron GT",
      year: 2024,
      price: 92000,
      horsepower: 637,
      engine: "Electric Motor",
      fuel: "Electric",
      transmission: "Automatic",
      topSpeed: 250,
      mileage: 0,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format",
      description: "The Audi RS e-tron GT is a powerful electric sports car with a range of up to 500 km."
    },
    {
      id: 4,
      brand: "Toyota",
      model: "Supra GR",
      year: 2024,
      price: 55000,
      horsepower: 382,
      engine: "3.0L Turbo I6",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 250,
      mileage: 0,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format",
      description: "The Toyota Supra GR is a legendary sports car that has been revived with modern technology."
    },
    {
      id: 5,
      brand: "Tesla",
      model: "Model S Plaid",
      year: 2024,
      price: 90000,
      horsepower: 1020,
      engine: "Electric Motor",
      fuel: "Electric",
      transmission: "Automatic",
      topSpeed: 322,
      mileage: 0,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format",
      description: "Tesla Model S Plaid is the fastest production car with 1020 horsepower and 0-100 km/h in 2.1 seconds."
    },
    {
      id: 6,
      brand: "Chevrolet",
      model: "Corvette Z06",
      year: 2024,
      price: 85000,
      horsepower: 670,
      engine: "5.5L V8",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 315,
      mileage: 0,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&auto=format",
      description: "The Chevrolet Corvette Z06 is an American supercar with exceptional performance."
    },
    {
      id: 7,
      brand: "Lamborghini",
      model: "Huracan STO",
      year: 2024,
      price: 250000,
      horsepower: 640,
      engine: "5.2L V10",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 310,
      mileage: 0,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format",
      description: "Lamborghini Huracan STO is a track-focused supercar with a powerful V10 engine."
    },
    {
      id: 8,
      brand: "Ferrari",
      model: "F8 Tributo",
      year: 2024,
      price: 280000,
      horsepower: 720,
      engine: "3.9L V8 Twin-Turbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 340,
      mileage: 0,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&auto=format",
      description: "Ferrari F8 Tributo is the ultimate sports car with exceptional performance and style."
    },
    {
      id: 9,
      brand: "Porsche",
      model: "911 Turbo S",
      year: 2024,
      price: 200000,
      horsepower: 640,
      engine: "3.8L Flat-6 Twin-Turbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 330,
      mileage: 0,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format",
      description: "Porsche 911 Turbo S is a legendary sports car with incredible performance."
    },
    {
      id: 10,
      brand: "Bugatti",
      model: "Chiron Super Sport",
      year: 2024,
      price: 3800000,
      horsepower: 1600,
      engine: "8.0L W16 Quad-Turbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 440,
      mileage: 0,
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format",
      description: "Bugatti Chiron Super Sport is one of the fastest and most expensive cars in the world."
    },
    {
      id: 11,
      brand: "BMW",
      model: "M5 CS",
      year: 2024,
      price: 120000,
      horsepower: 635,
      engine: "4.4L V8 Twin-Turbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 305,
      mileage: 0,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&auto=format",
      description: "BMW M5 CS is a high-performance luxury sedan with exceptional power."
    },
    {
      id: 12,
      brand: "Mercedes",
      model: "EQS 580",
      year: 2024,
      price: 110000,
      horsepower: 516,
      engine: "Electric Motor",
      fuel: "Electric",
      transmission: "Automatic",
      topSpeed: 210,
      mileage: 0,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format",
      description: "Mercedes EQS 580 is a luxury electric sedan with exceptional range and comfort."
    },
    {
      id: 13,
      brand: "Audi",
      model: "RS7 Sportback",
      year: 2024,
      price: 115000,
      horsepower: 591,
      engine: "4.0L V8 Twin-Turbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 280,
      mileage: 0,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format",
      description: "Audi RS7 Sportback is a powerful luxury sedan with a sleek design."
    },
    {
      id: 14,
      brand: "Toyota",
      model: "GR Yaris",
      year: 2024,
      price: 35000,
      horsepower: 257,
      engine: "1.6L Turbo I3",
      fuel: "Petrol",
      transmission: "Manual",
      topSpeed: 230,
      mileage: 0,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format",
      description: "Toyota GR Yaris is a compact sports car with rally-inspired performance."
    },
    {
      id: 15,
      brand: "Tesla",
      model: "Model X",
      year: 2024,
      price: 70000,
      horsepower: 670,
      engine: "Electric Motor",
      fuel: "Electric",
      transmission: "Automatic",
      topSpeed: 262,
      mileage: 0,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format",
      description: "Tesla Model X is an electric SUV with impressive performance and Falcon Wing doors."
    },
    {
      id: 16,
      brand: "Chevrolet",
      model: "Camaro ZL1",
      year: 2024,
      price: 65000,
      horsepower: 650,
      engine: "6.2L V8 Supercharged",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 290,
      mileage: 0,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&auto=format",
      description: "Chevrolet Camaro ZL1 is a powerful muscle car with exceptional performance."
    },
    {
      id: 17,
      brand: "Lamborghini",
      model: "Urus S",
      year: 2024,
      price: 230000,
      horsepower: 666,
      engine: "4.0L V8 Twin-Turbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 305,
      mileage: 0,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format",
      description: "Lamborghini Urus S is a super SUV with impressive performance and luxury."
    },
    {
      id: 18,
      brand: "Ferrari",
      model: "Purosangue",
      year: 2024,
      price: 350000,
      horsepower: 715,
      engine: "6.5L V12",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 310,
      mileage: 0,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&auto=format",
      description: "Ferrari Purosangue is the first SUV from Ferrari with a powerful V12 engine."
    },
    {
      id: 19,
      brand: "Porsche",
      model: "Taycan Turbo S",
      year: 2024,
      price: 185000,
      horsepower: 750,
      engine: "Electric Motor",
      fuel: "Electric",
      transmission: "Automatic",
      topSpeed: 260,
      mileage: 0,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format",
      description: "Porsche Taycan Turbo S is an electric sports car with exceptional performance."
    },
    {
      id: 20,
      brand: "Bugatti",
      model: "Veyron 16.4",
      year: 2024,
      price: 2500000,
      horsepower: 1200,
      engine: "8.0L W16 Quad-Turbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 407,
      mileage: 0,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format",
      description: "Bugatti Veyron 16.4 is a legendary hypercar with incredible performance."
    },
    {
      id: 21,
      brand: "BMW",
      model: "i8",
      year: 2024,
      price: 75000,
      horsepower: 369,
      engine: "1.5L Turbo I3 + Electric",
      fuel: "Hybrid",
      transmission: "Automatic",
      topSpeed: 250,
      mileage: 0,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&auto=format",
      description: "BMW i8 is a hybrid sports car with a futuristic design."
    },
    {
      id: 22,
      brand: "Mercedes",
      model: "G-Class",
      year: 2024,
      price: 150000,
      horsepower: 577,
      engine: "4.0L V8 Twin-Turbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 220,
      mileage: 0,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format",
      description: "Mercedes G-Class is a legendary off-road vehicle with exceptional luxury."
    },
    {
      id: 23,
      brand: "Audi",
      model: "R8 V10",
      year: 2024,
      price: 160000,
      horsepower: 602,
      engine: "5.2L V10",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 330,
      mileage: 0,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format",
      description: "Audi R8 V10 is a mid-engine sports car with a powerful V10 engine."
    },
    {
      id: 24,
      brand: "Toyota",
      model: "Land Cruiser",
      year: 2024,
      price: 85000,
      horsepower: 409,
      engine: "3.5L V6 Twin-Turbo",
      fuel: "Petrol",
      transmission: "Automatic",
      topSpeed: 210,
      mileage: 0,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format",
      description: "Toyota Land Cruiser is a legendary off-road vehicle with exceptional reliability."
    }
  ];

  // States
  const [cars, setCars] = useState(carData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [sortOption, setSortOption] = useState('default');
  const [favorites, setFavorites] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [email, setEmail] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isComparing, setIsComparing] = useState(false);
  const [cartNotification, setCartNotification] = useState('');

  // Refs
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const testimonialsRef = useRef(null);
  const faqRef = useRef(null);
  const contactRef = useRef(null);

  // Effects
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }

    const savedCompare = localStorage.getItem('compareList');
    if (savedCompare) {
      setCompareList(JSON.parse(savedCompare));
    }

    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    document.body.className = isDarkMode ? 'dark-mode' : '';
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('compareList', JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Filter and sort cars
  const getFilteredAndSortedCars = useCallback(() => {
    let filtered = [...cars];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(car =>
        car.brand.toLowerCase().includes(term) ||
        car.model.toLowerCase().includes(term)
      );
    }

    if (selectedBrand !== 'All') {
      filtered = filtered.filter(car => car.brand === selectedBrand);
    }

    if (selectedPrice !== 'All') {
      switch (selectedPrice) {
        case '<30k':
          filtered = filtered.filter(car => car.price < 30000);
          break;
        case '30k-60k':
          filtered = filtered.filter(car => car.price >= 30000 && car.price <= 60000);
          break;
        case '60k-100k':
          filtered = filtered.filter(car => car.price > 60000 && car.price <= 100000);
          break;
        case '100k+':
          filtered = filtered.filter(car => car.price > 100000);
          break;
        default:
          break;
      }
    }

    switch (sortOption) {
      case 'price-low-high':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => b.year - a.year);
        break;
      case 'oldest':
        filtered.sort((a, b) => a.year - b.year);
        break;
      case 'a-z':
        filtered.sort((a, b) => a.model.localeCompare(b.model));
        break;
      case 'z-a':
        filtered.sort((a, b) => b.model.localeCompare(a.model));
        break;
      default:
        break;
    }

    return filtered;
  }, [cars, searchTerm, selectedBrand, selectedPrice, sortOption]);

  const displayedCars = getFilteredAndSortedCars();
  const brands = ['All', ...new Set(carData.map(car => car.brand))];

  // Toggle favorite
  const toggleFavorite = (carId) => {
    setFavorites(prev =>
      prev.includes(carId)
        ? prev.filter(id => id !== carId)
        : [...prev, carId]
    );
  };

  // Toggle compare
  const toggleCompare = (carId) => {
    if (compareList.includes(carId)) {
      setCompareList(prev => prev.filter(id => id !== carId));
    } else {
      if (compareList.length >= 4) {
        alert('You can compare maximum 4 cars.');
        return;
      }
      setCompareList(prev => [...prev, carId]);
    }
  };

  // Add to cart
  const addToCart = (car) => {
    if (!cart.find(item => item.id === car.id)) {
      setCart(prev => [...prev, car]);
      setCartNotification(`${car.brand} ${car.model} added to cart!`);
      setTimeout(() => setCartNotification(''), 3000);
    } else {
      setCartNotification(`${car.brand} ${car.model} already in cart!`);
      setTimeout(() => setCartNotification(''), 3000);
    }
  };

  // Remove from cart
  const removeFromCart = (carId) => {
    setCart(prev => prev.filter(item => item.id !== carId));
  };

  // Open modal
  const openModal = (car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCar(null);
  };

  // Scroll to section
  const scrollToSection = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  // FAQ toggle
  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Newsletter subscribe
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      alert('Thank you for subscribing!');
      setEmail('');
    } else {
      alert('Please enter a valid email address.');
    }
  };

  // Contact form submit
  const handleContactSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = contactForm;
    if (name && email && message && email.includes('@')) {
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 3000);
      setContactForm({ name: '', email: '', message: '' });
    } else {
      alert('Please fill all fields correctly.');
    }
  };

  // Back to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loader">
          <div className="loader-car">
            <i className="fas fa-car"></i>
          </div>
          <div className="loader-text">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`app ${isDarkMode ? 'dark' : ''}`}>
      {/* Cart Notification */}
      {cartNotification && (
        <div className="cart-notification">
          <i className="fas fa-check-circle"></i>
          <span>{cartNotification}</span>
        </div>
      )}

      {/* Header */}
      <header className={`header ${isDarkMode ? 'dark' : ''}`}>
        <div className="header-container">
          <div className="logo" onClick={() => scrollToSection(heroRef)}>
            <i className="fas fa-car"></i>
            <span>CAR HUB</span>
          </div>

          <nav className={`nav ${isMobileMenuOpen ? 'active' : ''}`}>
            <ul>
              <li><a href="#" onClick={() => scrollToSection(heroRef)}>Home</a></li>
              <li><a href="#" onClick={() => scrollToSection(featuresRef)}>Cars</a></li>
              <li><a href="#" onClick={() => scrollToSection(testimonialsRef)}>Brands</a></li>
              <li><a href="#" onClick={() => scrollToSection(faqRef)}>About</a></li>
              <li><a href="#" onClick={() => scrollToSection(contactRef)}>Contact</a></li>
            </ul>
          </nav>

          <div className="header-actions">
            <button className="cart-btn" onClick={() => setIsComparing(!isComparing)}>
              <i className="fas fa-shopping-cart"></i>
              {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
            </button>
            <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)}>
              <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" ref={heroRef}>
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Find Your Dream Car</h1>
            <p className="hero-subtitle">The best luxury, sport and electric cars.</p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => scrollToSection(featuresRef)}>
                Explore Cars
              </button>
              <button className="btn btn-secondary" onClick={() => scrollToSection(faqRef)}>
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Search, Filter, Sort */}
      <section className="search-section">
        <div className="container">
          <div className="search-filters">
            <div className="search-box">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search by brand or model..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>

              <select value={selectedPrice} onChange={(e) => setSelectedPrice(e.target.value)}>
                <option value="All">All Prices</option>
                <option value="<30k">Under $30k</option>
                <option value="30k-60k">$30k - $60k</option>
                <option value="60k-100k">$60k - $100k</option>
                <option value="100k+">Over $100k</option>
              </select>

              <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                <option value="default">Sort by</option>
                <option value="price-low-high">Price: Low → High</option>
                <option value="price-high-low">Price: High → Low</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="a-z">A - Z</option>
                <option value="z-a">Z - A</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Car Grid */}
      <section className="cars-section" ref={featuresRef}>
        <div className="container">
          <h2 className="section-title">Our Premium Collection</h2>
          <div className="cars-grid">
            {displayedCars.map(car => (
              <div className="car-card" key={car.id}>
                <div className="car-image">
                  <img src={car.image} alt={`${car.brand} ${car.model}`} loading="lazy" />
                  <button
                    className={`favorite-btn ${favorites.includes(car.id) ? 'active' : ''}`}
                    onClick={() => toggleFavorite(car.id)}
                  >
                    <i className="fas fa-heart"></i>
                  </button>
                </div>
                <div className="car-info">
                  <div className="car-header">
                    <h3>{car.brand} {car.model}</h3>
                    <span className="car-year">{car.year}</span>
                  </div>
                  <div className="car-details">
                    <span><i className="fas fa-gauge-high"></i> {car.horsepower} HP</span>
                    <span><i className="fas fa-engine"></i> {car.engine.split(' ')[0]}</span>
                    <span><i className="fas fa-gas-pump"></i> {car.fuel}</span>
                  </div>
                  <div className="car-rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fas fa-star ${i < Math.floor(car.rating) ? 'active' : ''}`}></i>
                      ))}
                    </div>
                    <span>{car.rating}</span>
                  </div>
                  <div className="car-footer">
                    <span className="car-price">${car.price.toLocaleString()}</span>
                    <div className="car-actions">
                      <button
                        className="cart-btn-small"
                        onClick={() => addToCart(car)}
                        title="Add to Cart"
                      >
                        <i className="fas fa-shopping-cart"></i>
                      </button>
                      <button
                        className={`compare-btn ${compareList.includes(car.id) ? 'active' : ''}`}
                        onClick={() => toggleCompare(car.id)}
                        title="Compare"
                      >
                        <i className="fas fa-scale-balanced"></i>
                      </button>
                      <button className="details-btn" onClick={() => openModal(car)}>
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid" ref={testimonialsRef}>
            <div className="feature-card">
              <i className="fas fa-car-side"></i>
              <h3>Luxury Cars</h3>
              <p>Premium vehicles with exceptional comfort and style</p>
            </div>
            <div className="feature-card">
              <i className="fas fa-bolt"></i>
              <h3>Electric Cars</h3>
              <p>Eco-friendly vehicles with cutting-edge technology</p>
            </div>
            <div className="feature-card">
              <i className="fas fa-flag-checkered"></i>
              <h3>Sports Cars</h3>
              <p>High-performance vehicles for adrenaline lovers</p>
            </div>
            <div className="feature-card">
              <i className="fas fa-truck"></i>
              <h3>SUV</h3>
              <p>Spacious vehicles for family and adventure</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="statistics-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <i className="fas fa-car"></i>
              <h3>500+</h3>
              <p>Cars Available</p>
            </div>
            <div className="stat-item">
              <i className="fas fa-building"></i>
              <h3>100+</h3>
              <p>Brands</p>
            </div>
            <div className="stat-item">
              <i className="fas fa-users"></i>
              <h3>10k+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-item">
              <i className="fas fa-star"></i>
              <h3>99%</h3>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section" ref={faqRef}>
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p>"Amazing selection of luxury cars. The service was exceptional!"</p>
              <div className="testimonial-author">
                <div className="avatar"><i className="fas fa-user"></i></div>
                <div>
                  <h4>John Doe</h4>
                  <span>CEO, Tech Corp</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p>"Best car buying experience ever. Highly recommend CAR HUB!"</p>
              <div className="testimonial-author">
                <div className="avatar"><i className="fas fa-user"></i></div>
                <div>
                  <h4>Jane Smith</h4>
                  <span>Marketing Director</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p>"Professional team and great quality cars. Will definitely return!"</p>
              <div className="testimonial-author">
                <div className="avatar"><i className="fas fa-user"></i></div>
                <div>
                  <h4>Mike Johnson</h4>
                  <span>Entrepreneur</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-container">
            {[
              { q: "How can I book a test drive?", a: "You can book a test drive by visiting our showroom or contacting us through our website. Our team will help you schedule a convenient time." },
              { q: "Do you offer financing options?", a: "Yes, we offer flexible financing options with competitive interest rates. Contact our finance team for personalized solutions." },
              { q: "What is your return policy?", a: "We offer a 7-day return policy on all purchases. Terms and conditions apply. Contact us for more details." },
              { q: "How long does delivery take?", a: "Delivery typically takes 3-5 business days depending on your location. We'll keep you updated throughout the process." }
            ].map((faq, index) => (
              <div className={`faq-item ${activeFaq === index ? 'active' : ''}`} key={index}>
                <button className="faq-question" onClick={() => toggleFaq(index)}>
                  <span>{faq.q}</span>
                  <i className={`fas ${activeFaq === index ? 'fa-minus' : 'fa-plus'}`}></i>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-box">
            <h3>Subscribe to Our Newsletter</h3>
            <p>Stay updated with our latest offers and new arrivals</p>
            <form onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" ref={contactRef}>
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-container">
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                required
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                required
              ></textarea>
              <button type="submit" className="btn btn-primary">
                {formSubmitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="logo">
                <i className="fas fa-car"></i>
                <span>CAR HUB</span>
              </div>
              <p>Your premium car destination</p>
              <div className="social-icons">
                <a href="#"><i className="fab fa-facebook"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#" onClick={() => scrollToSection(heroRef)}>Home</a></li>
                <li><a href="#" onClick={() => scrollToSection(featuresRef)}>Cars</a></li>
                <li><a href="#" onClick={() => scrollToSection(testimonialsRef)}>Brands</a></li>
                <li><a href="#" onClick={() => scrollToSection(contactRef)}>Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Info</h4>
              <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
              <p><i className="fas fa-envelope"></i> info@carhub.com</p>
              <p><i className="fas fa-map-marker-alt"></i> 123 Luxury Ave, NY</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 CAR HUB. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button className="back-to-top" onClick={scrollToTop}>
          <i className="fas fa-arrow-up"></i>
        </button>
      )}

      {/* Detail Modal */}
      {isModalOpen && selectedCar && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <i className="fas fa-times"></i>
            </button>
            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedCar.image} alt={`${selectedCar.brand} ${selectedCar.model}`} />
              </div>
              <div className="modal-info">
                <h2>{selectedCar.brand} {selectedCar.model}</h2>
                <p className="modal-price">${selectedCar.price.toLocaleString()}</p>
                <p className="modal-description">{selectedCar.description}</p>
                <div className="modal-specs">
                  <div className="spec-item">
                    <span className="spec-label">Year</span>
                    <span className="spec-value">{selectedCar.year}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Engine</span>
                    <span className="spec-value">{selectedCar.engine}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Horsepower</span>
                    <span className="spec-value">{selectedCar.horsepower} HP</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Transmission</span>
                    <span className="spec-value">{selectedCar.transmission}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Fuel</span>
                    <span className="spec-value">{selectedCar.fuel}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Top Speed</span>
                    <span className="spec-value">{selectedCar.topSpeed} km/h</span>
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => addToCart(selectedCar)}>
                  <i className="fas fa-shopping-cart"></i> Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {compareList.length >= 2 && (
        <div className="compare-container">
          <button className="compare-toggle" onClick={() => setIsComparing(!isComparing)}>
            <i className="fas fa-scale-balanced"></i>
            <span>Compare ({compareList.length})</span>
          </button>
          {isComparing && (
            <div className="compare-modal">
              <div className="compare-header">
                <h3>Compare Cars</h3>
                <button onClick={() => setIsComparing(false)}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="compare-table">
                <table>
                  <thead>
                    <tr>
                      <th>Specification</th>
                      {compareList.map(id => {
                        const car = carData.find(c => c.id === id);
                        return (
                          <th key={id}>
                            <div className="compare-car">
                              <img src={car.image} alt={car.model} />
                              <p>{car.brand} {car.model}</p>
                              <button className="remove-compare" onClick={() => toggleCompare(id)}>
                                <i className="fas fa-times"></i>
                              </button>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Price</td>
                      {compareList.map(id => {
                        const car = carData.find(c => c.id === id);
                        return <td key={id}>${car.price.toLocaleString()}</td>;
                      })}
                    </tr>
                    <tr>
                      <td>Engine</td>
                      {compareList.map(id => {
                        const car = carData.find(c => c.id === id);
                        return <td key={id}>{car.engine}</td>;
                      })}
                    </tr>
                    <tr>
                      <td>Horsepower</td>
                      {compareList.map(id => {
                        const car = carData.find(c => c.id === id);
                        return <td key={id}>{car.horsepower} HP</td>;
                      })}
                    </tr>
                    <tr>
                      <td>Transmission</td>
                      {compareList.map(id => {
                        const car = carData.find(c => c.id === id);
                        return <td key={id}>{car.transmission}</td>;
                      })}
                    </tr>
                    <tr>
                      <td>Fuel</td>
                      {compareList.map(id => {
                        const car = carData.find(c => c.id === id);
                        return <td key={id}>{car.fuel}</td>;
                      })}
                    </tr>
                    <tr>
                      <td>Top Speed</td>
                      {compareList.map(id => {
                        const car = carData.find(c => c.id === id);
                        return <td key={id}>{car.topSpeed} km/h</td>;
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Cart Modal */}
      {isComparing && cart.length > 0 && (
        <div className="cart-modal">
          <div className="cart-header">
            <h3><i className="fas fa-shopping-cart"></i> Your Cart ({cart.length})</h3>
            <button onClick={() => setIsComparing(false)}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className="cart-items">
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.model} />
                <div className="cart-item-info">
                  <h4>{item.brand} {item.model}</h4>
                  <p>${item.price.toLocaleString()}</p>
                </div>
                <button className="remove-from-cart" onClick={() => removeFromCart(item.id)}>
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <h4>Total: ${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}</h4>
            <button className="btn btn-primary">Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;