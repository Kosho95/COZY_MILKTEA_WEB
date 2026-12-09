import React, { useEffect, useRef, useState } from 'react';
import { X, Trash2 } from 'lucide-react';
import { LEGAL_DOCS, BUSINESS, findLegalDoc, clearLocalPersonalData } from '../legal/legalContent';

export default function LegalModal({ docId, onClose, onChangeDoc, onDeletedLocalData }) {
  const doc = findLegalDoc(docId);
  const closeBtnRef = useRef(null);
  const contentRef = useRef(null);
  const [deleted, setDeleted] = useState(false);

  useEffect(() => {
    closeBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
    setDeleted(false);
  }, [docId]);

  if (!doc) return null;

  const handleDeleteLocal = () => {
    const ok = window.confirm(
      'Xóa giỏ hàng, phiên đăng nhập và thông tin giao hàng đã ghi nhớ trên thiết bị này?'
    );
    if (!ok) return;
    clearLocalPersonalData();
    onDeletedLocalData?.();
    setDeleted(true);
  };

  return (
    <div
      data-lenis-prevent
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(38, 23, 19, 0.65)',
        zIndex: 160,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-title"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--text-body)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '760px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid var(--border-soft)',
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '18px 20px 12px',
          borderBottom: '1px solid var(--border-light)',
          flexShrink: 0,
        }}>
          <div>
            <h2 id="legal-title" style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-dark)' }}>
              {doc.title}
            </h2>
            <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
              {BUSINESS.name} • Hiệu lực từ {BUSINESS.effectiveDate}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng trang pháp lý"
            style={{
              width: '36px',
              height: '36px',
              flexShrink: 0,
              borderRadius: '50%',
              border: '1px solid var(--border-soft)',
              backgroundColor: 'var(--bg-surface-soft)',
              color: 'var(--text-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Các trang pháp lý"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            flexShrink: 0,
            gap: '8px',
            padding: '12px 20px',
            borderBottom: '1px solid var(--border-light)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          {LEGAL_DOCS.map((d) => {
            const active = d.id === doc.id;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeDoc(d.id)}
                style={{
                  padding: '7px 13px',
                  borderRadius: '999px',
                  whiteSpace: 'nowrap',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: `1px solid ${active ? 'var(--primary-600)' : 'var(--border-soft)'}`,
                  backgroundColor: active ? 'var(--primary-600)' : 'var(--bg-surface-soft)',
                  color: active ? '#fff' : 'var(--text-body)',
                }}
              >
                {d.title}
              </button>
            );
          })}
        </div>

        <div
          ref={contentRef}
          role="tabpanel"
          data-lenis-prevent
          style={{
            flex: 1,
            minHeight: 0,
            padding: '18px 20px 24px',
            overflowY: 'auto',
            overscrollBehavior: 'contain',
            fontSize: '14px',
            lineHeight: 1.65,
          }}
        >
          <p style={{ marginBottom: '16px', color: 'var(--text-body)' }}>{doc.intro}</p>

          {doc.sections.map((s) => (
            <section key={s.heading} style={{ marginBottom: '18px' }}>
              <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '6px' }}>
                {s.heading}
              </h3>
              {(s.paragraphs || []).map((p, i) => (
                <p key={`p-${i}`} style={{ marginBottom: '6px' }}>{p}</p>
              ))}
              {s.list && (
                <ul style={{ paddingLeft: '20px', listStyle: 'disc', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {s.list.map((item, i) => (
                    <li key={`l-${i}`}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {(doc.id === 'privacy' || doc.id === 'cookie') && (
            <div style={{
              marginTop: '8px',
              padding: '14px',
              borderRadius: '12px',
              border: '1px solid var(--border-soft)',
              backgroundColor: 'var(--bg-surface-soft)',
            }}>
              <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '6px' }}>
                Quản lý dữ liệu của bạn
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={handleDeleteLocal}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 14px',
                    borderRadius: '999px',
                    border: 'none',
                    backgroundColor: '#B42318',
                    color: '#fff',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <Trash2 size={15} aria-hidden="true" />
                  <span>Xóa dữ liệu trên thiết bị này</span>
                </button>
                <a
                  href={BUSINESS.zalo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-dark)', textDecoration: 'underline' }}
                >
                  Gửi yêu cầu xóa dữ liệu trên máy chủ qua Zalo
                </a>
              </div>
              <p role="status" aria-live="polite" style={{ fontSize: '12.5px', marginTop: '8px', color: 'var(--text-muted)' }}>
                {deleted
                  ? 'Đã xóa dữ liệu cá nhân lưu trên thiết bị này.'
                  : 'Yêu cầu xóa trên máy chủ được xử lý trong vòng 72 giờ sau khi xác minh số điện thoại.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
