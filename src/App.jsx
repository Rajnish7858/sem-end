import React, { useState } from "react";
import "./index.css"; 

export default function App() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-root">
      <header className="hero">
        <div className="hero-inner">
          <h1>
            Book Event <span className="accent"></span>
          </h1>
          <p className="tag">Welcome to KL university Book Event</p>
        </div>
      </header>

      <main className="container">
        <section className="card event-details">
          <h2>Event Details</h2>
          <ul>
            <li><strong>Date:</strong> 28 November 2025</li>
            <li><strong>Time:</strong> 5:00 PM — 8:00 PM</li>
            <li><strong>Venue:</strong> Central Library</li>
            <li><strong>Chief Guest:</strong> Renowned Author H.C.Verma</li>
          </ul>
        </section>

        <section className="card about-book">
          <h2>About the Book</h2>
          <p>
            <em>The Formulas</em> is a mathematics book containing small tricks and formulas to solve any kind of mathematics problem.
          </p>
          <div className="book-meta">
            <div><strong>Genre:</strong> Fantasy</div>
            <div><strong>Pages:</strong> 416</div>
            <div><strong>Publisher:</strong> H.C.Verma</div>
          </div>
        </section>

        <section className="card register">
          <h2>Register</h2>
          {submitted ? (
            <div className="thanks">
              <h3>Thanks, {form.name || "friend"}!</h3>
              <p>We've received your registration. Confirmation sent to <strong>{form.email}</strong>.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="reg-form">
              <label>
                Name
                <input name="name" value={form.name} onChange={handleChange} required />
              </label>

              <label>
                Email
                <input name="email" type="email" value={form.email} onChange={handleChange} required />
              </label>

              <button type="submit" className="btn">Submit</button>
            </form>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>Contact us at <a href="rajnish7858@gmail.com">rajnish7858@gmail.com</a></p>
      </footer>
    </div>
  );
}
