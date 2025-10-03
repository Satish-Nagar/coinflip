import React, { useState } from 'react';
import { Coins, Wallet, TrendingUp } from 'lucide-react';
import { WalletButton } from '@vechain/dapp-kit-react';

const CoinFlipGame: React.FC = () => {
  const [betAmount, setBetAmount] = useState<string>('');
  const [guess, setGuess] = useState<boolean>(true);
  const [contractAddress, setContractAddress] = useState<string>('');
  const [fundAmount, setFundAmount] = useState<string>('');
  const [contractBalance, setContractBalance] = useState<string>('0');
  const [ownerAddress, setOwnerAddress] = useState<string>('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-4xl mx-auto">
        <WalletButton/>
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Coins className="w-16 h-16 text-yellow-400" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-2">Coin Flip Game</h1>
          <p className="text-blue-200">Double or nothing - Test your luck!</p>
        </div>

        {/* Contract Connection */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <Wallet className="w-6 h-6 mr-2" />
            Contract Connection
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-2">
                Contract Address
              </label>
              <input
                type="text"
                value={contractAddress}
                onChange={(e) => setContractAddress(e.target.value)}
                placeholder="0x..."
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors">
              Connect Wallet
            </button>
          </div>
        </div>

        {/* Main Game Area */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <Coins className="w-6 h-6 mr-2" />
            Play Coin Flip
          </h2>
          
          <div className="space-y-6">
            {/* Bet Amount */}
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-2">
                Bet Amount (ETH)
              </label>
              <input
                type="number"
                step="0.001"
                value={betAmount}
                onChange={(e) => setBetAmount(e.target.value)}
                placeholder="0.0"
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Guess Selection */}
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-3">
                Choose Your Side
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setGuess(true)}
                  className={`py-6 rounded-lg font-semibold text-lg transition-all ${
                    guess
                      ? 'bg-yellow-500 text-gray-900 shadow-lg shadow-yellow-500/50'
                      : 'bg-white/5 text-white border border-white/20 hover:bg-white/10'
                  }`}
                >
                  Heads (True)
                </button>
                <button
                  onClick={() => setGuess(false)}
                  className={`py-6 rounded-lg font-semibold text-lg transition-all ${
                    !guess
                      ? 'bg-yellow-500 text-gray-900 shadow-lg shadow-yellow-500/50'
                      : 'bg-white/5 text-white border border-white/20 hover:bg-white/10'
                  }`}
                >
                  Tails (False)
                </button>
              </div>
            </div>

            {/* Flip Button */}
            <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-gray-900 font-bold py-4 rounded-lg text-xl transition-all shadow-lg">
              Flip Coin 🪙
            </button>

            {/* Potential Payout */}
            <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4">
              <p className="text-green-300 text-sm mb-1">Potential Win</p>
              <p className="text-white text-2xl font-bold">
                {betAmount ? (parseFloat(betAmount) * 2).toFixed(4) : '0.0000'} ETH
              </p>
            </div>
          </div>
        </div>

        {/* Contract Info & Owner Functions */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Contract Balance */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">Contract Info</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-blue-200 mb-2">
                  Contract Balance
                </label>
                <div className="bg-white/5 px-4 py-3 rounded-lg">
                  <p className="text-white text-xl font-semibold">
                    {contractBalance} ETH
                  </p>
                </div>
              </div>
              <div>
                <label className="block text-sm text-blue-200 mb-2">
                  Owner Address
                </label>
                <div className="bg-white/5 px-4 py-3 rounded-lg">
                  <p className="text-white text-xs font-mono break-all">
                    {ownerAddress || 'Not connected'}
                  </p>
                </div>
              </div>
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition-colors">
                Get Contract Balance
              </button>
            </div>
          </div>

          {/* Fund Contract (Owner Only) */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Fund Contract (Owner Only)
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-blue-200 mb-2">
                  Fund Amount (ETH)
                </label>
                <input
                  type="number"
                  step="0.001"
                  value={fundAmount}
                  onChange={(e) => setFundAmount(e.target.value)}
                  placeholder="0.0"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors">
                Fund Contract
              </button>
              <p className="text-xs text-yellow-300">
                ⚠️ Only the contract owner can fund the contract
              </p>
            </div>
          </div>
        </div>

        {/* Recent Events Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mt-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">Recent Flips</h3>
          <div className="space-y-2">
            <div className="bg-white/5 p-3 rounded-lg">
              <p className="text-gray-400 text-sm">No recent flips to display</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinFlipGame;