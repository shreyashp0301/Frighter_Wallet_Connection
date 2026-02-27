import { signTransaction, getAddress, setAllowed } from "@stellar/freighter-api";
import * as Stellarsdk from "@stellar/stellar-sdk";

const server = new Stellarsdk.Horizon.Server("https://horizon-testnet.stellar.org");

// Check connection and request permission - this triggers the Freighter popup
const checkConnection = async () => {
    try {
        const isAllowed = await setAllowed();
        return isAllowed;
    } catch (error) {
        console.error("Error checking connection:", error);
        if (error.message && error.message.includes("not installed")) {
            throw new Error("Freighter wallet extension not found. Please install it from Chrome Web Store.");
        }
        throw new Error("Failed to connect to Freighter wallet. Please make sure the extension is installed and enabled.");
    }
};

// Retrieve user's public key from Freighter
const retreivePublicKey = async () => {
    try {
        const { address } = await getAddress();
        if (!address) {
            throw new Error("Could not retrieve address from Freighter");
        }
        return address;
    } catch (error) {
        console.error("Error retrieving public key:", error);
        throw new Error("Failed to retrieve public key from wallet");
    }
};

// Get XLM balance from Stellar Testnet
const getBalance = async () => {
    try {
        await setAllowed();
        const { address } = await getAddress();
        
        if (!address) {
            throw new Error("Address not found");
        }

        const account = await server.loadAccount(address);
        const xlm = account.balances.find((b) => b.asset_type === "native");
        
        if (!xlm) {
            console.warn("No XLM balance found, returning 0");
            return "0";
        }
        
        return xlm.balance;
    } catch (error) {
        console.error("Error fetching balance:", error);
        throw new Error("Failed to fetch balance from Stellar network");
    }
};

// Sign a transaction with the user's wallet
const userSignTransaction = async (xdr, network, signwidth) => {
    try {
        const result = await signTransaction(xdr, {
            network,
            accounttosign: signwidth,
        });
        return result;
    } catch (error) {
        console.error("Error signing transaction:", error);
        throw new Error("Failed to sign transaction");
    }
};

export { checkConnection, retreivePublicKey, getBalance, userSignTransaction };