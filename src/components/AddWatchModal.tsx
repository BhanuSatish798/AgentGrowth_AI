import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import {
  X,
  Bell,
  ShieldCheck,
} from 'lucide-react';

export const AddWatchModal: React.FC = () => {
  const {
    isAddWatchModalOpen,
    setIsAddWatchModalOpen,
    selectedProductForWatch,
    addToWatchlist,
    formatPrice,
    showNotification,
  } = useAgent();

  const product = selectedProductForWatch;
  const currentPrice = product?.price || 78990;
  const [targetPrice, setTargetPrice] = useState(currentPrice - 3990);
  const [autoBuy, setAutoBuy] = useState(false);
  const [channel, setChannel] = useState<'PUSH' | 'TELEGRAM' | 'EMAIL'>('PUSH');

  if (!isAddWatchModalOpen || !product) return null;

  const handleSaveWatch = () => {
    addToWatchlist({
      productId: product.id,
      productTitle: product.title,
      productImage: product.image,
      currentPrice: currentPrice,
      targetPrice: targetPrice,
      retailer: product.merchants.find((m) => m.isBestPrice)?.name || 'Direct Store',
      autoBuyAuthorized: autoBuy,
    });
    setIsAddWatchModalOpen(false);
    showNotification(`Active price watch armed for ${product.title} at ${formatPrice(targetPrice)}.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#0A0B1E] rounded-xl border border-purple-500/40 w-full max-w-md p-5 sm:p-6 shadow-2xl shadow-purple-950/60 relative space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1E1F35] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-300">
              <Bell className="w-4 h-4 text-green-400" />
            </div>
            <div>
              <h2 className="text-base font-display font-bold text-white tracking-tight">
                Arm Price Watch
              </h2>
              <p className="text-[11px] text-slate-400 font-mono">
                Continuous 24/7 autonomous monitoring
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAddWatchModalOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-[#1E1F35] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Product Snapshot */}
        <div className="bg-[#050610] p-2.5 rounded-lg border border-[#1E1F35] flex items-center gap-3">
          <img
            src={product.image}
            alt={product.title}
            className="w-11 h-11 rounded-lg object-cover border border-[#1E1F35]"
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-white line-clamp-1">{product.title}</h4>
            <span className="text-[10px] font-mono text-slate-400">
              Live Price: <strong className="text-white">{formatPrice(currentPrice)}</strong>
            </span>
          </div>
        </div>

        {/* Target Price Configuration */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">Target Trigger Price</span>
            <span className="text-green-400 font-bold text-sm sm:text-base">{formatPrice(targetPrice)}</span>
          </div>
          <input
            type="range"
            min={currentPrice - 15000}
            max={currentPrice}
            step={500}
            value={targetPrice}
            onChange={(e) => setTargetPrice(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-green-500"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-500">
            <span>{formatPrice(currentPrice - 15000)}</span>
            <span>Drop: {Math.round(((currentPrice - targetPrice) / currentPrice) * 100)}%</span>
            <span>{formatPrice(currentPrice)}</span>
          </div>
        </div>

        {/* Alert Channel */}
        <div className="space-y-1">
          <span className="text-xs font-mono text-slate-400 block">Notification Channel</span>
          <div className="grid grid-cols-3 gap-2 text-xs font-mono">
            {(['PUSH', 'TELEGRAM', 'EMAIL'] as const).map((ch) => (
              <button
                key={ch}
                onClick={() => setChannel(ch)}
                className={`py-1.5 px-2 rounded-md border transition-all ${
                  channel === ch
                    ? 'bg-purple-600/30 text-purple-300 border-purple-500 font-bold'
                    : 'bg-[#050610] text-slate-400 border-[#1E1F35]'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* Auto Buy Permission Toggle */}
        <div className="bg-[#050610] p-3 rounded-lg border border-[#1E1F35] flex items-start gap-2.5">
          <input
            type="checkbox"
            id="auto-buy-check"
            checked={autoBuy}
            onChange={(e) => setAutoBuy(e.target.checked)}
            className="mt-0.5 w-3.5 h-3.5 rounded border-slate-700 bg-slate-900 text-purple-600 focus:ring-purple-500"
          />
          <label htmlFor="auto-buy-check" className="cursor-pointer">
            <span className="text-xs font-semibold text-white block">
              Authorize Instant Auto-Buy Trigger
            </span>
            <span className="text-[10px] text-slate-400 leading-tight block mt-0.5">
              Secure inventory when price drops to or below {formatPrice(targetPrice)}.
            </span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            onClick={() => setIsAddWatchModalOpen(false)}
            className="px-3.5 py-1.5 text-xs font-mono text-slate-400 hover:text-slate-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSaveWatch}
            className="flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold bg-green-600 hover:bg-green-500 text-white shadow-md shadow-green-600/30 transition-all font-display"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Arm Watch</span>
          </button>
        </div>
      </div>
    </div>
  );
};
