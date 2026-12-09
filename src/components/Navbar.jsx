import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, Clock, ExternalLink, Sparkles, X, Coffee, User, ShieldCheck } from 'lucide-react';
import { formatVND } from '../api';
import ThemeToggle from './ThemeToggle';
import { pressable } from '../utils/a11y';

export default function Navbar({
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenTracker,
  searchQuery,
  setSearchQuery,
  adminUrl,
  currentUser,
  onOpenLogin,
  onOpenAdmin,
  isDark,
  onToggleTheme
}) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 40,
      backgroundColor: 'rgba(255, 251, 245, 0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-light)',
      transition: 'all 0.2s ease'
    }}>
      <div className="container navbar-container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '76px',
        gap: '14px'
      }}>
        {/* Brand Logo */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', flexShrink: 0 }}
          {...pressable(() => window.scrollTo({ top: 0, behavior: 'smooth' }), { label: 'Cozy Milk Tea - Về đầu trang' })}
        >
          <div className="brand-logo-icon" style={{
            width: '42px',
            height: '42px',
            borderRadius: '13px',
            backgroundColor: 'var(--primary-600)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
            boxShadow: '0 4px 14px rgba(93, 64, 55, 0.25)',
            flexShrink: 0
          }}>
            <Coffee size={22} color="#fff" />
          </div>
          <div>
            <div className="brand-title-text" style={{
              fontSize: '18px',
              fontWeight: 800,
              fontFamily: 'Quicksand, sans-serif',
              color: 'var(--text-dark)',
              lineHeight: 1.15,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>Cozy Tea</span>
              <span className="brand-title-badge" style={{
                fontSize: '10px',
                padding: '2px 6px',
                backgroundColor: 'var(--accent-orange-light)',
                color: 'var(--accent-orange)',
                borderRadius: '20px',
                fontWeight: 700
              }}>F&B</span>
            </div>
            <div className="brand-subtitle" style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500 }}>
              Hương Vị Đậm Đà • Pha Chế Tươi Mới
            </div>
          </div>
        </div>

        {/* 1. Live Search Bar trên Desktop */}
        <div className="navbar-desktop-search">
          <Search size={18} style={{
            position: 'absolute',
            left: '14px',
            color: searchFocused ? 'var(--primary-600)' : 'var(--text-light)',
            transition: 'color 0.2s'
          }} />
          <input
            type="text"
            placeholder="Tìm món trà sữa, cà phê, topping yêu thích..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{
              width: '100%',
              height: '44px',
              padding: '0 38px 0 42px',
              borderRadius: 'var(--radius-full)',
              border: `1.5px solid ${searchFocused ? 'var(--primary-500)' : 'var(--border-soft)'}`,
              backgroundColor: searchFocused ? '#fff' : 'var(--bg-surface-soft)',
              color: 'var(--text-dark)',
              fontSize: '14px',
              outline: 'none',
              boxShadow: searchFocused ? '0 4px 16px rgba(121, 85, 72, 0.12)' : 'none',
              transition: 'all 0.2s ease'
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Xóa từ khóa tìm kiếm"
              style={{
                position: 'absolute',
                right: '12px',
                color: 'var(--text-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-100)'
              }}
            >
              <X size={12} />
            </button>
          )}
        </div>

        {/* 2. Right Actions trên Desktop */}
        <div className="navbar-desktop-actions">
          {/* Nút Đăng nhập / Thẻ thành viên VIP */}
          <button
            onClick={onOpenLogin}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              padding: currentUser ? '6px 14px 6px 8px' : '9px 15px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: currentUser ? 'var(--accent-orange-light)' : 'var(--bg-surface-soft)',
              color: currentUser ? 'var(--accent-orange)' : 'var(--text-body)',
              fontSize: '13px',
              fontWeight: 700,
              border: `1.5px solid ${currentUser ? 'rgba(255,112,67,0.35)' : 'var(--border-soft)'}`,
              transition: 'all 0.2s ease',
              cursor: 'pointer'
            }}
            title={currentUser ? "Xem Thẻ tích điểm Cozy Loyalty" : "Đăng nhập khách hàng"}
          >
            {currentUser ? (
              <>
                <div style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-orange)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px'
                }}>
                  <Coffee size={22} color="#fff" />
                </div>
                <span style={{ maxWidth: '110px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {currentUser.name}
                </span>
                <span style={{
                  fontSize: '11px',
                  padding: '2px 7px',
                  backgroundColor: '#fff',
                  borderRadius: '10px',
                  color: 'var(--accent-orange)',
                  fontWeight: 800,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.08)'
                }}>
                  ⭐ {currentUser.points || 7}
                </span>
              </>
            ) : (
              <>
                <User size={16} color="var(--primary-600)" />
                <span>Đăng Nhập</span>
              </>
            )}
          </button>

          {/* Track Orders Button */}
          <button
            onClick={onOpenTracker}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 14px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--bg-surface-soft)',
              color: 'var(--text-body)',
              fontSize: '13px',
              fontWeight: 600,
              border: '1px solid var(--border-soft)',
              transition: 'all 0.2s ease'
            }}
          >
            <Clock size={16} color="var(--primary-500)" />
            <span>Tra Cứu</span>
          </button>

          {/* Admin Dashboard Button */}
          <button
            onClick={onOpenAdmin}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 14px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--primary-50)',
              color: 'var(--primary-700)',
              fontSize: '13px',
              fontWeight: 700,
              border: '1px solid var(--primary-200)',
              transition: 'all 0.2s ease',
              cursor: 'pointer'
            }}
            title="Mở Bảng Điều Khiển Quản Trị Viên (SPA)"
          >
            <ShieldCheck size={16} color="var(--primary-600)" />
            <span>Quản Trị</span>
          </button>

          {/* NÚT CHUYỂN ĐỔI CHẾ ĐỘ SÁNG TỐI SUN-MOON WALKER */}
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

          {/* Cart Button with Spring Elasticity */}
          <motion.button
            id="nav-cart-btn"
            className="nav-cart-btn-target"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 18 }}
            onClick={onOpenCart}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '9px 18px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--primary-600)',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 700,
              boxShadow: '0 6px 18px rgba(93, 64, 55, 0.28)',
              border: 'none',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="badge-bounce"
                  style={{
                    position: 'absolute',
                    top: '-9px',
                    right: '-11px',
                    backgroundColor: 'var(--accent-orange)',
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: 800,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                  }}
                >
                  {cartCount}
                </span>
              )}
            </div>
            <span>Giỏ hàng</span>
            {cartTotal > 0 && (
              <span style={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '12px',
                fontFamily: 'Quicksand, sans-serif'
              }}>
                {formatVND(cartTotal)}
              </span>
            )}
          </motion.button>
        </div>

        {/* 3. Right Actions trên MOBILE (Gọn gàng bằng Icon, không bị tràn viền) */}
        <div className="navbar-mobile-actions">
          {/* Nút Đăng nhập / VIP trên điện thoại */}
          <button
            onClick={onOpenLogin}
            className="navbar-mobile-btn"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: currentUser ? 'var(--accent-orange-light)' : 'var(--bg-surface-soft)',
              color: currentUser ? 'var(--accent-orange)' : 'var(--primary-700)',
              border: `1.5px solid ${currentUser ? 'var(--accent-orange)' : 'var(--border-soft)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
            title={currentUser ? currentUser.name : "Đăng nhập"}
          >
            {currentUser ? (
              <span style={{ fontSize: '16px' }}>🧋</span>
            ) : (
              <User size={18} />
            )}
            {currentUser && (
              <span style={{
                position: 'absolute',
                top: '-3px',
                right: '-3px',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-orange)'
              }} />
            )}
          </button>

          {/* Nút Tra cứu đơn trên điện thoại */}
          <button
            onClick={onOpenTracker}
            className="navbar-mobile-btn"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-surface-soft)',
              color: 'var(--primary-600)',
              border: '1px solid var(--border-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title="Tra cứu đơn hàng"
          >
            <Clock size={18} />
          </button>

          {/* Nút Quản trị trên điện thoại */}
          <button
            onClick={onOpenAdmin}
            className="navbar-mobile-btn"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-50)',
              color: 'var(--primary-700)',
              border: '1px solid var(--primary-200)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title="Bảng Quản Trị"
          >
            <ShieldCheck size={18} />
          </button>

          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

          {/* Nút Giỏ hàng trên điện thoại */}
          <motion.button
            id="nav-cart-btn-mobile"
            whileTap={{ scale: 0.9 }}
            onClick={onOpenCart}
            className="navbar-mobile-cart-btn nav-cart-btn-target"
            style={{
              height: '36px',
              padding: '0 12px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--primary-600)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              border: 'none',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <ShoppingBag size={17} />
            {cartCount > 0 && (
              <span style={{
                backgroundColor: 'var(--accent-orange)',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 800,
                padding: '1px 6px',
                borderRadius: '10px'
              }}>
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>
      </div>

      {/* 4. Thanh Tìm Kiếm Dành Riêng Cho Mobile (Chiếm full-width dòng 2, cực kỳ thoáng) */}
      <div className="navbar-mobile-search">
        <div style={{ position: 'relative', width: '100%', display: 'flex', alignItems: 'center' }}>
          <Search size={16} style={{
            position: 'absolute',
            left: '12px',
            color: 'var(--text-light)'
          }} />
          <input
            type="text"
            placeholder="Tìm món trà sữa, cà phê, topping..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              height: '38px',
              padding: '0 32px 0 36px',
              borderRadius: 'var(--radius-full)',
              border: '1.5px solid var(--border-soft)',
              backgroundColor: '#fff',
              color: 'var(--text-dark)',
              fontSize: '13px',
              outline: 'none',
              boxShadow: 'var(--shadow-sm)'
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Xóa từ khóa tìm kiếm"
              style={{
                position: 'absolute',
                right: '10px',
                color: 'var(--text-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-100)'
              }}
            >
              <X size={11} />
            </button>
          )}
        </div>
      </div>

      {/* THANH TIẾN TRÌNH CUỘN TRANG (GSAP / LENIS SCROLL PROGRESS BAR) */}
      <div
        id="scroll-progress-bar"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: '3px',
          width: '0%',
          background: 'linear-gradient(90deg, #FF8FA3 0%, #F4A261 50%, #FFD166 100%)',
          boxShadow: '0 0 10px rgba(255, 143, 163, 0.7)',
          zIndex: 50,
          pointerEvents: 'none',
          transition: 'width 0.08s linear'
        }}
      />
    </header>
  );
}
