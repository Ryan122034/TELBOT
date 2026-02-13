import React from 'react';
import { Icons } from '../constants';

const actions = [
  { name: 'Transfer', icon: Icons.Send },
  { name: 'Deposit', icon: Icons.Deposit },
  { name: 'Withdraw', icon: Icons.Withdraw },
  { name: 'Exchange', icon: Icons.Exchange },
];

export const ActionButtons: React.FC = () => {
  return (
    <div className="flex justify-between items-start px-6 pb-6">
      {actions.map((action) => (
        <div key={action.name} className="flex flex-col items-center gap-2">
          <button className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20 active:scale-95 transition-transform">
             <action.icon className="w-6 h-6 text-white" />
          </button>
          <span className="text-xs font-medium text-blue-500 text-center">{action.name}</span>
        </div>
      ))}
    </div>
  );
};