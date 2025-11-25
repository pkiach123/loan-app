import { useState, useEffect } from 'react';
import api from './api';

function App() {
    const [message, setMessage] = useState('Loading...');
    const [health, setHealth] = useState('');

    useEffect(() => {
        // Test the endpoint
        api.get('/your-endpoint')
            .then(response => {
                setMessage(response.data.message);
            })
            .catch(error => {
                console.error('Error:', error);
                setMessage('Error connecting to backend');
            });

        // Check health
        api.get('/health')
            .then(response => {
                setHealth(response.data.status);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h1>Loan App</h1>
            <p>Backend Message: <strong>{message}</strong></p>
            <p>Backend Health: <strong>{health}</strong></p>
        </div>
    );
}

export default App;