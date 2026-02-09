const Contact = () => {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>Get in touch with us for any inquiries or project discussions.</p>
      <div style={{marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px'}}>
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>📧 Email</h3>
          <p><strong>masengeshoisimbi@gmail.com</strong></p>
          <p>Send us an email anytime for inquiries and support.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>📞 Phone</h3>
          <p><strong>+250796296091</strong></p>
          <p>Call us during business hours for immediate assistance.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>📍 Location</h3>
          <p><strong>Kigali, Rwanda</strong></p>
          <p>Visit our office for face-to-face consultations.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>🕒 Business Hours</h3>
          <p><strong>Mon-Fri:</strong> 8:00 AM - 6:00 PM</p>
          <p><strong>Sat:</strong> 9:00 AM - 2:00 PM</p>
          <p><strong>Sun:</strong> Closed</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;