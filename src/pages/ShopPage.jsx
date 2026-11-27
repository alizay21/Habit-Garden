import React, { useState } from 'react';
import { ShoppingBag, Star, Droplets, Check, Sparkles, Package } from 'lucide-react';
import { useHabits } from '../context/HabitContext';

const SHOP_SEEDS = [
  {
    id: 'seed_sunflower',
    name: 'Golden Sunflower',
    category: 'Seeds',
    cost: 30,
    icon: '🌻',
    desc: 'Bright golden petals that follow the morning sunshine.'
  },
  {
    id: 'seed_tulip',
    name: 'Sweet Pink Tulip',
    category: 'Seeds',
    cost: 30,
    icon: '🌷',
    desc: 'A gentle pastel tulip symbolizing daily grace and kindness.'
  },
  {
    id: 'seed_rose',
    name: 'Velvet Rose',
    category: 'Seeds',
    cost: 45,
    icon: '🌹',
    desc: 'A romantic blooming rose that honors long consistency.'
  },
  {
    id: 'seed_daisy',
    name: 'Meadow Daisy',
    category: 'Seeds',
    cost: 25,
    icon: '🌼',
    desc: 'Sunny and cheerful petals that brighten any lawn.'
  },
  {
    id: 'seed_lavender',
    name: 'French Lavender',
    category: 'Seeds',
    cost: 40,
    icon: '🌾',
    desc: 'Calming fragrance that brings serenity to your evening routine.'
  },
  {
    id: 'seed_sakura',
    name: 'Sakura Bonsai',
    category: 'Seeds',
    cost: 75,
    icon: '🌸',
    desc: 'Delicate pink cherry blossoms celebrating small victories.'
  },
  {
    id: 'seed_succulent',
    name: 'Rosette Succulent',
    category: 'Seeds',
    cost: 35,
    icon: '🪴',
    desc: 'Resilient and hardy, thriving on steady daily habits.'
  },
  {
    id: 'seed_strawberry',
    name: 'Wild Strawberry',
    category: 'Seeds',
    cost: 50,
    icon: '🍓',
    desc: 'Sweet scarlet berries that reward your healthy choices.'
  }
];

const SHOP_DECORATIONS = [
  {
    id: 'decor_bench',
    name: 'Wooden Garden Bench',
    category: 'Decor',
    cost: 80,
    icon: '🪑',
    desc: 'A handcrafted cedar bench for restful contemplation.'
  },
  {
    id: 'decor_birdbath',
    name: 'Stone Birdbath',
    category: 'Decor',
    cost: 60,
    icon: '🕊️',
    desc: 'Attracts little bluebirds and songbirds to your garden.'
  },
  {
    id: 'decor_lanterns',
    name: 'Fairy Lanterns',
    category: 'Decor',
    cost: 90,
    icon: '🏮',
    desc: 'Soft golden glow that illuminates your garden at dusk.'
  },
  {
    id: 'decor_windmill',
    name: 'Cozy Windmill',
    category: 'Decor',
    cost: 120,
    icon: '🌾',
    desc: 'Whimsical blades turning gently with the summer breeze.'
  },
  {
    id: 'decor_cat_bed',
    name: 'Cozy Cat Cushion',
    category: 'Decor',
    cost: 70,
    icon: '🐱',
    desc: 'A soft velvet pillow for your sleepy garden kitten.'
  }
];

export default function ShopPage() {
  const { profile, inventory, purchaseItem } = useHabits();
  const [activeTab, setActiveTab] = useState('seeds');
  const [toastMessage, setToastMessage] = useState('');

  const handlePurchase = (item) => {
    const res = purchaseItem(item);
    setToastMessage(res.message);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const currentItems = activeTab === 'seeds' ? SHOP_SEEDS : SHOP_DECORATIONS;

  return (
    <div className="shop-page-container">
      {/* Shop Header */}
      <div className="shop-page-header">
        <div>
          <h2 className="shop-page-title">
            Garden Shop <span className="shop-bag-emoji">🛍️</span>
          </h2>
          <p className="shop-page-subtitle">
            Spend your hard-earned XP on rare seeds, cozy flowers, and whimsical garden decor.
          </p>
        </div>

        {/* Currency Balance Badges */}
        <div className="shop-balance-bar">
          <div className="balance-pill xp">
            <Star size={18} fill="#FAD161" color="#D19C1D" />
            <span className="balance-val">{profile.totalXP} XP</span>
          </div>
          <div className="balance-pill water">
            <Droplets size={18} fill="#75C2F6" color="#3B92CE" />
            <span className="balance-val">{profile.waterDrops} Drops</span>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="shop-toast-notification">
          <Sparkles size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="shop-tabs-row">
        <button
          className={`shop-tab-pill ${activeTab === 'seeds' ? 'active' : ''}`}
          onClick={() => setActiveTab('seeds')}
        >
          🌱 Seeds & Plants ({SHOP_SEEDS.length})
        </button>
        <button
          className={`shop-tab-pill ${activeTab === 'decor' ? 'active' : ''}`}
          onClick={() => setActiveTab('decor')}
        >
          🏡 Garden Decorations ({SHOP_DECORATIONS.length})
        </button>
        <button
          className={`shop-tab-pill ${activeTab === 'inventory' ? 'active' : ''}`}
          onClick={() => setActiveTab('inventory')}
        >
          <Package size={16} /> My Backpack ({inventory.length})
        </button>
      </div>

      {/* Inventory Tab */}
      {activeTab === 'inventory' ? (
        <div className="inventory-section">
          <h3 className="section-title">Your Owned Items</h3>
          {inventory.length === 0 ? (
            <div className="inventory-empty">
              <p>Your backpack is empty! Purchase seeds or decor above to decorate your garden.</p>
            </div>
          ) : (
            <div className="shop-items-grid">
              {[...SHOP_SEEDS, ...SHOP_DECORATIONS]
                .filter((item) => inventory.includes(item.id))
                .map((item) => (
                  <div key={item.id} className="shop-item-card owned-view">
                    <div className="item-icon-box">
                      <span className="item-emoji">{item.icon}</span>
                    </div>
                    <h4 className="item-title">{item.name}</h4>
                    <p className="item-desc">{item.desc}</p>
                    <div className="item-owned-badge">
                      <Check size={14} /> Owned in Sanctuary
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      ) : (
        /* Items Grid */
        <div className="shop-items-grid">
          {currentItems.map((item) => {
            const isOwned = inventory.includes(item.id);
            const canAfford = profile.totalXP >= item.cost;

            return (
              <div
                key={item.id}
                className={`shop-item-card ${isOwned ? 'already-owned' : !canAfford ? 'unaffordable' : ''}`}
              >
                <div className="item-icon-box">
                  <span className="item-emoji">{item.icon}</span>
                </div>

                <div className="item-info-wrap">
                  <h4 className="item-title">{item.name}</h4>
                  <p className="item-desc">{item.desc}</p>
                </div>

                <div className="item-card-bottom">
                  <div className="item-cost-badge">
                    <Star size={15} fill="#FAD161" color="#D19C1D" />
                    <span>{item.cost} XP</span>
                  </div>

                  {isOwned ? (
                    <button className="item-action-btn owned" disabled>
                      <Check size={14} /> Owned
                    </button>
                  ) : (
                    <button
                      className="item-action-btn buy"
                      onClick={() => handlePurchase(item)}
                      disabled={!canAfford}
                    >
                      {canAfford ? 'Adopt Item' : 'Need More XP'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
