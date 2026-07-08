import React from 'react';

function UserProfile(props) {
    const cardStyle = {
        border: '2px solid #007acc',
        borderRadius: '8px',
        padding: '15px',
        margin: '10px 0',
        backgroundColor: '#f9f9f9',
        fontFamily: 'Arial, sans-serif'
    };

    return (
        <div style={cardStyle}>
            <h3 style={{ color: '#20232a', margin: '0 0 10px 0' }}>Name: {props.name}</h3>
            <p style={{ margin: '5px 0' }}><strong>Course:</strong> {props.course}</p>
            <p style={{ margin: '5px 0' }}><strong>Center:</strong> {props.center}</p>
        </div>
    );
}

export default UserProfile;