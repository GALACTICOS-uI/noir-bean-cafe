import { useState } from "react";
import "./App.css";

function App() {
  const [activeCategory, setActiveCategory] = useState("Coffee");
  const [showBooking, setShowBooking] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const menuItems = {
    Coffee: [
      {
        name: "Caramel Cappuccino",
        description: "Rich espresso, steamed milk and house caramel.",
        price: "₹220",
      },
      {
        name: "Classic Espresso",
        description: "Double shot of freshly roasted specialty beans.",
        price: "₹160",
      },
      {
        name: "Vanilla Latte",
        description: "Silky espresso with steamed milk and vanilla.",
        price: "₹230",
      },
      {
        name: "Cold Brew",
        description: "Slow brewed for 18 hours, smooth and refreshing.",
        price: "₹240",
      },
    ],

    Food: [
      {
        name: "Avocado Toast",
        description: "Sourdough, smashed avocado, herbs and chilli flakes.",
        price: "₹280",
      },
      {
        name: "Truffle Mushroom Toast",
        description: "Wild mushrooms, parmesan and truffle oil.",
        price: "₹320",
      },
      {
        name: "Grilled Chicken Sandwich",
        description: "Grilled chicken, greens and house sauce.",
        price: "₹350",
      },
      {
        name: "Classic Breakfast",
        description: "Eggs, toast, roasted potatoes and fresh greens.",
        price: "₹300",
      },
    ],

    Desserts: [
      {
        name: "Chocolate Hazelnut Cake",
        description: "Dark chocolate cake with roasted hazelnuts.",
        price: "₹260",
      },
      {
        name: "Classic Cheesecake",
        description: "Creamy cheesecake with a buttery biscuit base.",
        price: "₹240",
      },
      {
        name: "Tiramisu",
        description: "Espresso soaked sponge with mascarpone cream.",
        price: "₹280",
      },
      {
        name: "Brownie & Ice Cream",
        description: "Warm chocolate brownie with vanilla ice cream.",
        price: "₹250",
      },
    ],
  };
  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">
        <div className="logo">NOIR & BEAN</div>

        <div className="nav-links">
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          className="nav-button"
          onClick={() => {
            setShowBooking(true);
            setBookingSubmitted(false);
          }}
        >
          Book a Table
        </button>
      </nav>


      {/* ================= HERO ================= */}

      <main className="hero">

        <div className="hero-content">

          <p className="eyebrow">
            SPECIALTY COFFEE • FRESH FOOD • GOOD VIBES
          </p>

          <h1>
            Coffee made
            <br />
            <span>beautifully.</span>
          </h1>

          <p className="hero-text">
            A modern café where great coffee, fresh food and good
            conversations come together.
          </p>

          <div className="hero-buttons">

            <button className="primary-button">
              Explore Menu →
            </button>

            <button className="secondary-button">
              Visit Us
            </button>

          </div>

        </div>


        <div className="hero-image">

          <div className="image-overlay"></div>

          <div className="hero-card">

            <span>☕</span>

            <div>
              <strong>Today's Special</strong>
              <p>Caramel Cappuccino</p>
            </div>

          </div>

        </div>

      </main>


      {/* ================= FEATURES ================= */}

      <section className="features">

        <div>
          <span>01</span>

          <h3>
            Specialty Coffee
          </h3>

          <p>
            Freshly roasted beans, expertly brewed.
          </p>
        </div>


        <div>
          <span>02</span>

          <h3>
            Fresh Every Day
          </h3>

          <p>
            Handcrafted food made with quality ingredients.
          </p>
        </div>


        <div>
          <span>03</span>

          <h3>
            Good Atmosphere
          </h3>

          <p>
            Your new favorite place to slow down.
          </p>
        </div>

      </section>


      {/* ================= MENU ================= */}

      <section
        className="menu-section"
        id="menu"
      >

        <div className="section-heading">

          <p className="eyebrow">
            OUR MENU
          </p>

          <h2>
            Made for your <span>moment.</span>
          </h2>

          <p>
            Carefully crafted drinks and food, made fresh every day.
          </p>

        </div>


        {/* MENU TABS */}

        <div className="menu-tabs">

          {["Coffee", "Food", "Desserts"].map((category) => (

            <button
              key={category}
              className={
                activeCategory === category
                  ? "active"
                  : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>

          ))}

        </div>


        {/* MENU ITEMS */}

        <div className="menu-grid">

          {menuItems[activeCategory].map((item, index) => (

            <div
              className="menu-card"
              key={item.name}
            >

              <div className="menu-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="menu-info">

                <h3>
                  {item.name}
                </h3>

                <p>
                  {item.description}
                </p>

              </div>

              <strong>
                {item.price}
              </strong>

            </div>

          ))}

        </div>


        <button className="full-menu-button">
          View Full Menu →
        </button>

      </section>


      {/* ================= ABOUT ================= */}

      <section
        className="about-section"
        id="about"
      >

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85"
            alt="Noir and Bean cafe interior"
          />

        </div>


        <div className="about-content">

          <p className="eyebrow">
            THE NOIR & BEAN EXPERIENCE
          </p>

          <h2>
            More than
            <br />
            <span>just coffee.</span>
          </h2>

          <p className="about-text">
            We believe a café should feel like your favorite corner
            of the city. Somewhere you can start your morning, meet
            an old friend, finish your work or simply sit back with
            a great cup of coffee.
          </p>

          <p className="about-text">
            Every drink is carefully crafted. Every plate is made
            fresh. And every detail is designed to make you want to
            stay a little longer.
          </p>

          <button className="secondary-button">
            Our Story →
          </button>

        </div>

      </section>


      {/* ================= GALLERY ================= */}

      <section
        className="gallery-section"
        id="gallery"
      >

        <div className="gallery-header">

          <div>

            <p className="eyebrow">
              A LOOK INSIDE
            </p>

            <h2>
              Your place for
              <br />
              <span>good moments.</span>
            </h2>

          </div>


          <p>
            From quiet mornings to late-night conversations,
            every corner of Noir & Bean is made to be enjoyed.
          </p>

        </div>


        <div className="gallery-grid">

          {/* SPACE */}

          <div className="gallery-item gallery-large">

            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85"
              alt="Noir and Bean cafe space"
            />

            <div className="gallery-label">
              THE SPACE
            </div>

          </div>


          {/* COFFEE */}

          <div className="gallery-item">

            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85"
              alt="Freshly brewed coffee"
            />

            <div className="gallery-label">
              THE COFFEE
            </div>

          </div>


          {/* VIBE */}

          <div className="gallery-item">

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85"
              alt="Cafe atmosphere"
            />

            <div className="gallery-label">
              THE VIBE
            </div>

          </div>

        </div>

      </section>


      {/* ================= REVIEWS ================= */}

      <section className="reviews-section">

        <p className="eyebrow">
          WHAT PEOPLE SAY
        </p>

        <div className="review-content">

          <div className="stars">
            ★★★★★
          </div>

          <h2>
            “The kind of café
            <br />
            <span>you don't want to leave.</span>”
          </h2>

          <p>
            — A happy customer
          </p>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        className="contact-section"
        id="contact"
      >

        <div className="contact-heading">

          <p className="eyebrow">
            COME SAY HELLO
          </p>

          <h2>
            Your table
            <br />
            <span>is waiting.</span>
          </h2>

        </div>


        <div className="contact-details">

          <div className="contact-item">

            <span>VISIT</span>

            <h3>
              24 Hazratganj
            </h3>

            <p>
              Lucknow, Uttar Pradesh
            </p>

          </div>


          <div className="contact-item">

            <span>OPENING HOURS</span>

            <h3>
              8:00 AM — 11:00 PM
            </h3>

            <p>
              Monday — Sunday
            </p>

          </div>


          <div className="contact-item">

            <span>CONTACT</span>

            <h3>
              +91 98765 43210
            </h3>

            <p>
              hello@noirandbean.com
            </p>

          </div>

        </div>


        <div className="contact-buttons">

          <button className="primary-button">
            Get Directions →
          </button>

          <button className="secondary-button">
            WhatsApp Us
          </button>
          {/* BOOKING MODAL */}

          {showBooking && (
            <div
              className="booking-overlay"
              onClick={() => setShowBooking(false)}
            >
              <div
                className="booking-modal"
                onClick={(e) => e.stopPropagation()}
              >

                <button
                  className="booking-close"
                  onClick={() => setShowBooking(false)}
                >
                  ×
                </button>

                {!bookingSubmitted ? (
                  <>
                    <p className="eyebrow">
                      RESERVE YOUR TABLE
                    </p>

                    <h2>
                      Make it a <span>moment.</span>
                    </h2>

                    <p className="booking-description">
                      Choose your preferred date and time and we'll
                      have your table ready.
                    </p>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setBookingSubmitted(true);
                      }}
                    >

                      <div className="form-row">

                        <div className="form-group">
                          <label>Name</label>
                          <input
                            type="text"
                            placeholder="Your name"
                            required
                          />
                        </div>

                        <div className="form-group">
                          <label>Phone</label>
                          <input
                            type="tel"
                            placeholder="+91 98765 43210"
                            required
                          />
                        </div>

                      </div>

                      <div className="form-row">

                        <div className="form-group">
                          <label>Date</label>
                          <input
                            type="date"
                            min={new Date().toISOString().split("T")[0]}
                            required
                          />
                        </div>

                        <div className="form-group">
                          <label>Time</label>
                          <input
                            type="time"
                            required
                          />
                        </div>

                      </div>

                      <div className="form-group">
                        <label>Guests</label>

                        <select defaultValue="2">
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="5">5 Guests</option>
                          <option value="6">6+ Guests</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Special Request</label>

                        <textarea
                          rows="3"
                          placeholder="Birthday, window seat, etc."
                        />
                      </div>

                      <button
                        type="submit"
                        className="booking-submit"
                      >
                        Confirm Reservation →
                      </button>

                    </form>
                  </>
                ) : (
                  <div className="booking-success">

                    <div className="success-icon">
                      ✓
                    </div>

                    <p className="eyebrow">
                      RESERVATION REQUESTED
                    </p>

                    <h2>
                      See you <span>soon.</span>
                    </h2>

                    <p>
                      Your reservation request has been received.
                      We'll contact you shortly to confirm your table.
                    </p>

                    <button
                      className="primary-button"
                      onClick={() => setShowBooking(false)}
                    >
                      Done
                    </button>

                  </div>
                )}

              </div>
            </div>
          )}
        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-logo">
          NOIR & BEAN
        </div>

        <p>
          Specialty coffee. Fresh food. Good vibes.
        </p>

        <div className="footer-links">

          <a href="#menu">
            Menu
          </a>

          <a href="#about">
            About
          </a>

          <a href="#gallery">
            Gallery
          </a>

          <a href="#contact">
            Contact
          </a>

        </div>

        <small>
          © 2026 Noir & Bean. Demo website.
        </small>

      </footer>

    </div>
  );
}

export default App;