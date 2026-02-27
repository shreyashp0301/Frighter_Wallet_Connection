import React, { useState } from 'react'
import './FreighterSetup.css'

const FreighterSetup = () => {
  const [showGuide, setShowGuide] = useState(true)

  if (!showGuide) return null

  return (
    <div className="freighter-setup-container">
      <div className="setup-card">
        <button className="close-btn" onClick={() => setShowGuide(false)}>✕</button>
        <h2>🚀 Getting Started with Freighter</h2>
        
        <div className="setup-steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Install Freighter Extension</h3>
              <p>
                Go to the <a href="https://freighter.app" target="_blank" rel="noopener noreferrer">
                  Freighter website
                </a> or <a href="https://chrome.google.com/webstore" target="_blank" rel="noopener noreferrer">
                  Chrome Web Store
                </a> and install the extension
              </p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Create or Import Account</h3>
              <p>
                Open the Freighter extension and create a new Stellar account or import an existing one
              </p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Add Testnet Funds</h3>
              <p>
                Use the <a href="https://friendbot.stellar.org" target="_blank" rel="noopener noreferrer">
                  Stellar Friendbot
                </a> to add testnet XLM to your account
              </p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h3>Connect to dApp</h3>
              <p>
                Click the "Connect Wallet" button above to connect your wallet to this dApp
              </p>
            </div>
          </div>
        </div>

        <div className="setup-info">
          <strong>ℹ️ Note:</strong> This app uses the Stellar Testnet. Make sure your Freighter wallet is also set to Testnet network.
        </div>
      </div>
    </div>
  )
}

export default FreighterSetup
