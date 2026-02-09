const Team = () => {
  return (
    <div>
      <h1>Our Team</h1>
      <p>Meet the talented professionals behind React Isimbi's success.</p>
      <div style={{marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px'}}>
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>Masengesho Isimbi Divine</h3>
          <p><strong>Founder & Lead Developer</strong></p>
          <p>Passionate React developer with expertise in modern web technologies and user experience design.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>Development Team</h3>
          <p><strong>Frontend Specialists</strong></p>
          <p>Our skilled developers create responsive, interactive, and performant web applications.</p>
        </div>
        
        <div style={{padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
           <h3>Design Team</h3>
          <p><strong>UI/UX Experts</strong></p>
          <p>Creative professionals focused on delivering exceptional user experiences and modern designs.</p>
        </div>
      </div>
    </div>
  );
};

export default Team;