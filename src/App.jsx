import React from 'react'
import './App.css'

function App() {
  React.useEffect(() => {
    const scriptUrl = "https://static.bidjs.com/5/bootstrap3/js/bidjs.min.js";
    if (!document.querySelector(`script[src="${scriptUrl}"]`)) {
      const script = document.createElement('script');
      script.src = scriptUrl;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>BidJS Integration</h1>
        <nav>
          <ul className="nav-links">
            {/* Navigation hooks as per BidJS documentation */}
            <li className="x-bidlogix--authenticated-hide hidden">
              <a href='/#!/login'>Log In</a>
            </li>
            <li className="x-bidlogix--authenticated-show hidden">
              <a href='/#!/mySales'>My Sales</a>
            </li>
            <li className="x-bidlogix--authenticated-show hidden">
              <a href='/#!/highBids'>My High Bids</a>
            </li>
            <li className="x-bidlogix--authenticated-show hidden">
              <a href='/#!/account'>My Settings</a>
            </li>
            <li className="x-bidlogix--authenticated-show hidden">
              <a href='/#!/logout'>Logout</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        {/* BidJS Containers */}
        {/* The Modal Container */}
        <div className="bidlogix-app bidjs-app" style={{ display: 'none' }}>
          {/* The style display:none is to hide the container wrapper itself ensuring the modal pops out correctly if bidjs doesn't handle the wrapper visibility. 
                However, usually bidjs handles its own visibility.
                Let's stick to strict docs:
                <div class="bidlogix-app bidjs-app"> <div id="bidlogix-modal"></div></div>
            */}
          <div id="bidlogix-modal"></div>
        </div>

        {/* The Main App Container */}
        <div className="container bidlogix-app">
          <div id="bidjs" className="bidjs-app"></div>
        </div>
      </main>
    </div>
  )
}

export default App
