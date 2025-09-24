import React from "react";

export default function Contact() {
  return (
    <section id="contact">
      <h2>Contact Us</h2>
      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea rows="5" placeholder="Your Message to NGOs" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
