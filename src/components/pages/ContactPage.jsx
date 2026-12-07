import { useState } from 'react';
import Layout from '../Layout.jsx';

// Component for contact page with a form that opens email client to send a message
function ContactPage() {
  // State to hold the status message for the form submission
  const [status, setStatus] = useState("");
  // Function to handle form submission and prepare the mailto link
  function prepareMessage(event) {
    // Prevent the default form submission behavior
    event.preventDefault();
    const form = event.currentTarget;
    // If the form content is invalid, stop
    if (!form.reportValidity()) return;

    // Create a FormData object to extract the form values
    const formData = new FormData(form);
    const recipient = "neharai@bu.edu";
    const subject = `[Portfolio] ${formData.get("subject")} — ${formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      String(formData.get("message"))
    ].join("\n");
    // Construct the mailto link with encoded values
    const mailto = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus("Your email app should open with your message ready to send.");
    window.location.href = mailto;
  }

  // Render the contact page with a form and contact details
  return (
    <Layout>
      <section className="page-desc-section contact-intro wrap"><h1>Send me a message.</h1></section>
      <section className="contact-section section-pad"><div className="wrap contact-layout">
        <aside className="contact-aside">
          <div className="contact-detail"><span>EMAIL</span><a href="mailto:neharai@bu.edu">neharai@bu.edu <span aria-hidden="true">↗</span></a></div>
          <div className="contact-detail"><span>LINKEDIN</span><a href="https://www.linkedin.com/in/neha-rai-8b5a09170/" target="_blank" rel="noreferrer">Find me on LinkedIn</a></div>
        </aside>
        <form className="contact-form" onSubmit={prepareMessage}>
          <div className="form-row">
            <label htmlFor="name">Name *<input id="name" name="name" autoComplete="name" required placeholder="Enter your name" /></label>
            <label htmlFor="email">Email address *<input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
          </div>
          <label htmlFor="subject">Topic *
            <select id="subject" name="subject" required defaultValue="">
              <option value="" disabled>Choose a topic</option>
              <option>Work</option><option>School</option><option>Personal</option><option>Something else</option>
            </select>
          </label>
          <label htmlFor="message">Message *<textarea id="message" name="message" rows="6" required placeholder="Write a message"></textarea></label>
          <div className="form-submit"><button className="button button-dark" type="submit">Send message <span aria-hidden="true">↗</span></button></div>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </div></section>
    </Layout>
  );
}

export default ContactPage;
