import { useCallback, useState } from 'react';
import './index.css';
import './App.css'
import videos from './video/videosss.mp4'


function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

   
     const calculateBMI = useCallback(() => {
    if (weight > 0 && height > 0) {
      const heightInMeters = height / 100;
      const bmiValue = weight / (heightInMeters * heightInMeters);
      setBmi(bmiValue.toFixed(2));

      if (bmiValue < 18.5) {
        setMessage('Underweight');
      } else if (bmiValue < 25) {
        setMessage('Normal weight');
      } else if (bmiValue < 30) {
        setMessage('Overweight');
      } else {
        setMessage('Obese');
      }
    } else {
      setBmi(null);
      setMessage('Please enter valid height and weight');
    }
  });

  return (
    <>
      <video  autoPlay loop muted>
        <source src={videos} type='video/mp4'></source>
        
      </video>
    <div className="container">
      <h1>BMI Calculator</h1>

      <div className="input-group">
        <label>Weight (kg):</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Height (cm):</label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </div>

      <button onClick={calculateBMI}>Calculate BMI</button>

      {bmi && (
        <div className="results">
          <p><strong>Your BMI:</strong> {bmi}</p>
          <p><strong>Status:</strong> {message}</p>
        </div>
      )}
    </div>

    </>
    
  );
}

export default App;


