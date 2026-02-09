const About = () => {
  return (
    <div>
      <h1>About React Isimbi</h1>
      <p>We are passionate developers dedicated to creating exceptional web experiences.</p>
      <div style={{marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px'}}>
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>Our Mission</h3>
          <p>To deliver cutting-edge React applications that empower businesses and delight users with innovative solutions.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>Our Vision</h3>
          <p>To be the leading provider of innovative web development solutions in the digital age.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>Innovation</h3>
          <p>Constantly exploring new technologies and approaches to deliver excellence in every project.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>Quality</h3>
          <p>Committed to delivering reliable, high-performance solutions that exceed expectations.</p>
        </div>
      </div>
    </div>
  );
};

export default About;