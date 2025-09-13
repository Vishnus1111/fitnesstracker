import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import WorkoutContext from './context/WorkoutContext';
import AuthContext from './context/AuthContent'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <AuthContext>
        <WorkoutContext>
            <App />
        </WorkoutContext>
    </AuthContext>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

