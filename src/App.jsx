import React from 'react';
import UserProfile from './UserProfile';

function App() {
    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', color: '#20232a' }}>Aptech Student Database</h1>
            <hr />
            <UserProfile name="Amara Okafor" course="ADSE (ReactJS)" center="Aptech Abuja" />
            <UserProfile name="Tunde Bakare" course="Smart Professional" center="Aptech Lagos" />
            <UserProfile name="John Doe" course="Software Engineering" center="Aptech Port Harcourt" />
        </div>
    );
}

export default App;