import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Menu from './components/Menu'

function App() {
  const [count, setCount] = useState(0)
  const [ipAdress, setIpAdress] = useState('');
  const greeting = import.meta.env.VITE_GREETING;

  useEffect(() => {
    const fetchIpAdress = async () => {

      // use environment variables
      const apiBase = import.meta.env.VITE_IPFY_API_URL;
      const apiURL = `${apiBase}?format=json`;

      try {
        const response = await fetch(apiURL);

        if (!response.ok) {
          throw new Error(`Network response was not ok: ${response.status}`);
        }

        const data = await response.json();
        setIpAdress(data.ip);

      } catch (error) {
        setIpAdress('Not Available');
        console.log(error);
      }

    }
    fetchIpAdress();
  }, [])

  return (
    <>
      <Header />
      <Menu />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <h2>{greeting}</h2>
      <h3>Your IP Adress is: {ipAdress}</h3>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <Footer />
    </>
  )
}

export default App
