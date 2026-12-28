
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, MapPin, CalendarDays, Users } from "lucide-react";
import { hotels } from "@/data/hotels";

const destinations = [
  {
    name: "Goa",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
  },
  {
    name: "Manali",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800",
  },
  {
    name: "Jaipur",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800",
  },
  {
    name: "Kerala",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
  },
];

export default function Home() {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  function handleSearch() {
    const params = new URLSearchParams({
      destination,
      checkIn,
      checkOut,
      guests,
    });

    window.location.href = `/hotels?${params.toString()}`;
  }

  return (
    <>
      <nav className="navbar">
        <Link href="/" className="logo">
          Smart<span>Stay.</span>
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/hotels">Explore Hotels</Link>
          <Link href="/#destinations">Destinations</Link>
          <Link href="/#offers">Offers</Link>
        </div>

        <div className="nav-actions">
          <Link href="/login" className="btn btn-outline">
            Login
          </Link>
          <Link href="/register" className="btn btn-primary">
            Sign Up
          </Link>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="container hero-content">
            <span className="hero-tag">
              YOUR JOURNEY BEGINS HERE
            </span>

            <h1>
              Find Your Perfect
              <br />
              Stay Anywhere.
            </h1>

            <p>
              Discover beautiful destinations, explore amazing
              hotels and create unforgettable travel experiences.
              Your next adventure starts with SmartStay.
            </p>

            <div className="search-panel">
              <div className="search-field">
                <label>
                  <MapPin size={14} /> DESTINATION
                </label>
                <input
                  value={destination}
                  onChange={(e) =>
                    setDestination(e.target.value)
                  }
                  placeholder="Where are you going?"
                />
              </div>

              <div className="search-field">
                <label>
                  <CalendarDays size={14} /> CHECK IN
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) =>
                    setCheckIn(e.target.value)
                  }
                />
              </div>

              <div className="search-field">
                <label>
                  <CalendarDays size={14} /> CHECK OUT
                </label>
                <input
                  type="date"
                  min={checkIn || undefined}
                  value={checkOut}
                  onChange={(e) =>
                    setCheckOut(e.target.value)
                  }
                />
              </div>

              <div className="search-field">
                <label>
                  <Users size={14} /> GUESTS
                </label>
                <select
                  value={guests}
                  onChange={(e) =>
                    setGuests(e.target.value)
                  }
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                </select>
              </div>

              <button
                className="btn btn-primary"
                onClick={handleSearch}
              >
                <Search size={17} /> Search
              </button>
            </div>
          </div>
        </section>

        <section className="section" id="destinations">
          <div className="container">
            <div className="section-heading">
              <small>Explore the world</small>
              <h2>Popular Destinations</h2>
              <p>
                Find your next favourite place to stay.
              </p>
            </div>

            <div className="destination-grid">
              {destinations.map((place) => (
                <Link
                  href={`/hotels?destination=${place.name}`}
                  key={place.name}
                  className="destination"
                  style={{
                    backgroundImage: `linear-gradient(transparent, #0005), url("${place.image}")`,
                  }}
                >
                  <h3>{place.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <small>Handpicked for you</small>
              <h2>Featured Hotels</h2>
              <p>
                Experience comfort, luxury and unforgettable stays.
              </p>
            </div>

            <div className="hotel-grid">
              {hotels.map((hotel) => (
                <article className="hotel-card" key={hotel.id}>
                  <Image
                    src={hotel.image}
                    alt={hotel.name}
                    width={800}
                    height={500}
                    unoptimized
                    className="hotel-image"
                  />

                  <div className="hotel-info">
                    <span className="rating">
                      ★ {hotel.rating}
                    </span>

                    <h3>{hotel.name}</h3>

                    <p className="hotel-location">
                      <MapPin size={14} /> {hotel.location}
                    </p>

                    <div className="hotel-bottom">
                      <div>
                        <span className="price">
                          ₹{hotel.price.toLocaleString("en-IN")}
                        </span>
                        <small> / night</small>
                      </div>

                      <Link
                        href={`/hotels?destination=${encodeURIComponent(
                          hotel.location
                        )}`}
                        className="btn btn-primary"
                      >
                        Explore
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="offers">
          <div className="container">
            <div className="offer">
              <div>
                <small>SMARTSTAY SPECIAL</small>
                <h2>Make Every Stay Special</h2>
                <p>
                  Discover beautiful stays and special offers
                  for your next journey.
                </p>
              </div>

              <Link href="/hotels" className="btn btn-primary"
                style={{
                  background: "#d5a968",
                  color: "#183b3b",
                }}
              >
                Explore Hotels
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div>
            <div className="logo" style={{ color: "white" }}>
              Smart<span>Stay.</span>
            </div>
            <p>Your journey, your comfort, your stay.</p>
          </div>

          <div>
            <h3>Explore</h3>
            <p><Link href="/hotels">Hotels</Link></p>
            <p><Link href="/#destinations">Destinations</Link></p>
          </div>

          <div>
            <h3>Account</h3>
            <p><Link href="/login">Login</Link></p>
            <p><Link href="/register">Register</Link></p>
          </div>
        </div>

        <p style={{ marginTop: 40 }}>
          © 2026 SmartStay. All rights reserved.
        </p>
      </footer>
    </>
  );
}

