import React, { useState } from 'react';
import { checkConnection, getBalance, retreivePublicKey, userSignTransaction } from './freighter';
import './Header.css';

const Header = () => {
  const [connected, setConnected] = useState(false);
  const [publicKey, setPublicKey] = useState("");
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const connectWallet = async () => {
    try {
      setLoading(true);
      setError("");

      // Request permission - this triggers the Freighter popup
      const allowed = await checkConnection();
      if (!allowed) {
        setError("Permission denied");
        alert("You denied the connection request. Please try again and approve the permission.");
        setLoading(false);
        return;
      }

      // Get public key
      const key = await retreivePublicKey();
      if (!key) {
        setError("Could not retrieve public key");
        setLoading(false);
        return;
      }

      // Get balance
      const bal = await getBalance();

      setPublicKey(key);
      setBalance(Number(bal).toFixed(2));
      setConnected(true);
    } catch (e) {
      console.error("Connection error:", e);
      setError(e.message || "Failed to connect wallet");
      alert(`Error: ${e.message || "Failed to connect wallet"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="header-bar">
      <div className="header-title">Stellar dApp</div>
      <div className="header-wallet-info">
        {publicKey && (
          <>
            <div className="wallet-address">
              {`${publicKey.slice(0, 4)}...${publicKey.slice(-4)}`}
            </div>
            <div className="wallet-balance">
              Balance: {balance} XLM
            </div>
          </>
        )}
        {error && (
          <div className="wallet-error" title={error}>
            ⚠️ {error}
          </div>
        )}
        <button
          type="button"
          className={connected ? "wallet-btn connected" : "wallet-btn"}
          onClick={connectWallet}
          disabled={connected || loading}
          title={connected ? "Wallet connected" : "Click to connect your Freighter wallet"}
        >
          {loading ? "Connecting..." : connected ? "Connected" : "Connect Wallet"}
        </button>
      </div>
    </header>
  );
};

export default Header;
