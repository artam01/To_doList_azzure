import { useEffect, useState } from 'react';

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch('http://localhost:5000/api/data')
      .then(res => res.json())
      .then(data => setMsg(data.message));
  }, []);

  return (
    <div>
      <h1>Projekti im Cloud</h1>
      <p>Mesazhi nga Backend: {msg}</p>
    </div>
  );
}
export default App;