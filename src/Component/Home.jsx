const Home = () => {
  return (
    <div>
      <h1>Welcome to React Isimbi</h1>
      <p>Your gateway to modern web development solutions.</p>
      <div style={{marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px'}}>
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>React Development</h3>
          <p>Building modern, scalable web applications with React and cutting-edge technologies.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>Web Applications</h3>
          <p>Creating powerful and efficient web solutions tailored to your business needs.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>User-Friendly UI</h3>
          <p>Designing intuitive interfaces that provide exceptional user experiences.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>Responsive Design</h3>
          <p>Ensuring your application works seamlessly across all devices and screen sizes.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;