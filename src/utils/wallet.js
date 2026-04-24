import { ethers } from 'ethers';

const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function balanceOf(address owner) view returns (uint256)'
];

export const getEthBalance = async (provider, address) => {
  if (!provider || !address) return '0';
  try {
    const balance = await provider.getBalance(address);
    return ethers.formatEther(balance);
  } catch (error) {
    console.error('Error fetching ETH balance:', error);
    return '0';
  }
};

export const getTokenBalance = async (provider, tokenAddress, walletAddress) => {
  if (!provider || !tokenAddress || !walletAddress) return '0';
  try {
    const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
    const balance = await contract.balanceOf(walletAddress);
    const decimals = await contract.decimals();
    return ethers.formatUnits(balance, decimals);
  } catch (error) {
    console.error('Error fetching token balance:', error);
    return '0';
  }
};

export const getTokenDetails = async (provider, tokenAddress) => {
  if (!provider || !tokenAddress) return { name: 'Unknown', symbol: 'UNK', decimals: 18 };
  try {
    const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
    const name = await contract.name();
    const symbol = await contract.symbol();
    const decimals = await contract.decimals();
    return { name, symbol, decimals };
  } catch (error) {
    console.error('Error fetching token details:', error);
    return { name: 'Unknown', symbol: 'UNK', decimals: 18 };
  }
};

export const isValidAddress = (address) => {
  try {
    return ethers.isAddress(address);
  } catch {
    return false;
  }
};