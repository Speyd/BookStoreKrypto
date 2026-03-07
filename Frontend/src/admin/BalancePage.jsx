import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import axios from "axios";
import { useNavigate } from "react-router";
import { CONTRACT } from "../../api";
import { showSuccess, showError } from "../ui/notifications";
import { ABI } from "../../abi";
import "./BalancePage.css";
import { getCurrentUser } from "./adminService";
import { Roles } from "./Role";
import { ROUTES } from "../../rout/router";

const BalancePage = () => {
  const navigate = useNavigate();

  const [contractAddress, setContractAddress] = useState("");
  const [chainId, setChainId] = useState("");
  const [account, setAccount] = useState("");
  const [isOwner, setIsOwner] = useState(false);
  const [balance, setBalance] = useState(null);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");


  useEffect(() => {
    const checkRole = async () => {
      try {
        const user = await getCurrentUser();
        if (user.role !== Roles.SUPERADMIN) {
          navigate(ROUTES.HOME, { replace: true });
        } else {
          setRole(user.role);
        }
      } catch (error) {
        console.error(error);
        navigate(ROUTES.HOME, { replace: true });
      } finally {
        setLoading(false);
      }
    };
    checkRole();
  }, [navigate]);

  useEffect(() => {
    if (!token) return;

    const loadContractInfo = async () => {
      try {
        const { data } = await axios.get(CONTRACT);
        setContractAddress(data.contractAddress);
      } catch (err) {
        console.error("Error loading contract data", err);
      }
    };

    loadContractInfo();
  }, [token]);

  useEffect(() => {
    if (!contractAddress) return;

    const init = async () => {
      if (!window.ethereum) {
        showError("Install MetaMask");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const network = await provider.getNetwork();
      setChainId(network.chainId.toString());

      const accounts = await provider.send("eth_requestAccounts", []);
      setAccount(accounts[0]);

      const contract = new ethers.Contract(contractAddress, ABI, provider);
      const ownerAddress = await contract.owner();

      setIsOwner(ownerAddress.toLowerCase() === accounts[0].toLowerCase());
    };

    init();
  }, [contractAddress]);

  useEffect(() => {
    if (!window.ethereum) return;

    const autoConnect = async () => {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        if (accounts.length > 0) {
          setAccount(accounts[0].address);
        }
      } catch (e) {
        console.error(e);
      }
    };

    autoConnect();
  }, []);

  const getBalance = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(contractAddress, ABI, provider);

    const result = await contract.getBalance();
    setBalance(ethers.formatEther(result));
  };

  const withdraw = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(contractAddress, ABI, signer);

    const tx = await contract.withdraw();
    await tx.wait();

    showSuccess("Withdraw successful");
    getBalance();
  };

  if (loading) return <div>Loading...</div>;
  if (!isOwner) return <h3 style={{ textAlign: "center" }}>Access denied (Not contract owner)</h3>;

  return (
    <div className="balance-card">
      <h3>Contract Management</h3>

      <div className="balance-info">
        <p><strong>Connected:</strong> {account}</p>
        <p><strong>Chain ID:</strong> {chainId}</p>
        {balance && <p><strong>Balance:</strong> {balance} ETH</p>}
      </div>

      <button onClick={getBalance}>Get Balance</button>
      <button onClick={withdraw} className="withdraw-btn">Withdraw</button>
    </div>
  );
};

export default BalancePage;