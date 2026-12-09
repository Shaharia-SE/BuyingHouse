'use client';
import { useState } from 'react';
export default function InquiryForm() {
  const [msg, setMsg] = useState('');
  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const subject = 'Sourcing inquiry from ' + (d.get('name') || '');
    const body = [
      'Name: ' + d.get('name'),
      'Company: ' + (d.get('company') || '-'),
      'Email: ' + d.get('email'),
      'Product interest: ' + d.get('product'),
      '',
      d.get('message'),
    ].join('\n');
    window.location.href =
      'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setMsg('Thank you! Your email app should open with your inquiry ready to send.');
  };
  return (
    <form id="inquiryForm" data-to="info@tarkhanscl.com" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input type="text" id="name" name="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="company">Company</label>
          <input type="text" id="company" name="company" />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input type="email" id="email" name="email" required />
      </div>
      <div className="form-group">
        <label htmlFor="product">Product Interest</label>
        <select id="product" name="product">
          <option>Jackets &amp; Outerwear</option>
          <option>Woven Garments</option>
          <option>Knitwear</option>
          <option>Bags &amp; Accessories</option>
          <option>Customized Apparel Sourcing</option>
          <option>International Trading Solutions</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="message">Message *</label>
        <textarea id="message" name="message" required></textarea>
      </div>
      <button type="submit" className="btn">
        Send Inquiry
      </button>
      <p className="form-msg" id="formMsg">
        {msg}
      </p>
    </form>
  );
}
