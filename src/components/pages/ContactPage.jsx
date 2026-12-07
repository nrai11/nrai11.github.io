import { useState } from 'react';
import Layout from '../Layout.jsx';

// Component for contact page with a form that opens email client to send a message
function ContactPage() {
  // State to hold the status message for the form submission
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});

  // Function to handle form submission and prepare the mailto link
  function prepareMessage(event) {
    // Prevent the default form submission behavior
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subjectValue = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const emailInput = form.elements.namedItem("email");
    const nextErrors = {};

    if (!name) nextErrors.name = "Enter your name.";
    if (!email) {
      nextErrors.email = "Enter your email address.";
    } else if (emailInput.validity.typeMismatch) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!subjectValue) nextErrors.subject = "Choose a topic.";
    if (!message) nextErrors.message = "Enter a message.";

    setErrors(nextErrors);
    setStatus("");
    if (Object.keys(nextErrors).length > 0) return;

    const recipient = "nrai@bu.edu";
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

  function clearFieldError(event) {
    const field = event.target.name;
    if (!field) return;

    setErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
  }

  // Render the contact page with a form and contact details
  return (
    <Layout>
      <section className="page-desc-section contact-intro wrap"><h1>Send me a message.</h1></section>
      <section className="contact-section section-pad"><div className="wrap contact-layout">
        <aside className="contact-aside">
          <div className="contact-detail"><span>EMAIL</span><a href="mailto:nrai@bu.edu">nrai@bu.edu <span aria-hidden="true">↗</span></a></div>
          <div className="contact-detail"><span>LINKEDIN</span><a href="https://www.linkedin.com/in/neha-rai-8b5a09170/" target="_blank" rel="noreferrer">Find me on LinkedIn</a></div>
        </aside>
        <form className="contact-form" onSubmit={prepareMessage} onChange={clearFieldError} noValidate>
          {Object.keys(errors).length > 0 && (
            <div className="form-error-summary" role="alert" aria-labelledby="form-error-title">
              <p id="form-error-title"><strong>Please correct the following:</strong></p>
              <ul>
                {Object.entries(errors).map(([field, message]) => (
                  <li id={`form-error-${field}`} key={field}>{message}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="form-row">
            <label htmlFor="name">Name *<input id="name" name="name" autoComplete="name" required placeholder="Enter your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "form-error-name" : undefined} /></label>
            <label htmlFor="email">Email address *<input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "form-error-email" : undefined} /></label>
          </div>
          <label htmlFor="subject">Topic *
            <select id="subject" name="subject" required defaultValue="" aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "form-error-subject" : undefined}>
              <option value="" disabled>Choose a topic</option>
              <option>Work</option><option>School</option><option>Personal</option><option>Something else</option>
            </select>
          </label>
          <label htmlFor="message">Message *<textarea id="message" name="message" rows="6" required placeholder="Write a message" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "form-error-message" : undefined}></textarea></label>
          <div className="form-submit"><button className="button button-dark" type="submit">Send message <span aria-hidden="true">↗</span></button></div>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </div></section>
    </Layout>
  );
}

export default ContactPage;
