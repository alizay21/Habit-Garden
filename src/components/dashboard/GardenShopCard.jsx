import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import SeedPacketIllustration from '../illustrations/SeedPacketIllustration';

export default function GardenShopCard() {
  const navigate = useNavigate();

  return (
    <div className="garden-shop-card">
      <div className="shop-card-header">
        <div className="shop-icon-circle">
          <ShoppingBag size={20} color="#C47345" strokeWidth={2.2} />
        </div>
        <h3 className="shop-card-title">Garden Shop</h3>
      </div>

      <p className="shop-card-desc">
        Unlock new seeds, decorations & more!
      </p>

      <button
        className="visit-shop-btn"
        onClick={() => navigate('/shop')}
      >
        <span>Visit Shop</span>
        <ArrowRight size={16} strokeWidth={2.2} />
      </button>

      {/* Seed Packet Illustration */}
      <div className="shop-seed-packet-wrap">
        <SeedPacketIllustration />
      </div>
    </div>
  );
}
