import React, { useEffect, useState } from 'react';

// Small dismissible banner linking to the Legal Updates 2027 hub.
// Shows once, then stays hidden for 14 days after closing (localStorage).
// Not a full-screen popup: it never covers the main heading or contact buttons.
const STORAGE_KEY = 'lawnexus-legal-updates-banner-closed';
const HIDE_DAYS = 14;

export default function LegalUpdatesBanner() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        try {
            const closedAt = Number(window.localStorage.getItem(STORAGE_KEY) || 0);
            const hideMs = HIDE_DAYS * 24 * 60 * 60 * 1000;
            if (!closedAt || Date.now() - closedAt > hideMs) {
                setVisible(true);
            }
        } catch (e) {
            setVisible(true);
        }
    }, []);

    if (!visible) return null;

    const close = () => {
        try {
            window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
        } catch (e) { /* ignore */ }
        setVisible(false);
    };

    return (
        <div
            role="region"
            aria-label="Legal updates"
            style={{
                position: 'fixed',
                left: '16px',
                bottom: '16px',
                zIndex: 60,
                maxWidth: 'min(420px, calc(100vw - 112px))',
                background: '#0f172a',
                color: '#ffffff',
                borderRadius: '14px',
                boxShadow: '0 12px 32px rgba(0,0,0,0.35)',
                padding: '14px 48px 14px 16px',
                fontSize: '0.95rem',
                lineHeight: 1.5,
            }}
        >
            <strong style={{ color: '#f59e0b' }}>New Legal Updates 2027</strong>
            <div>
                SECP book-entry shares, UBO Registry, IFRS 18, and a company
                registration guide for Chinese &amp; overseas investors.{' '}
                <a href="/legal-updates-2027/" style={{ color: '#fbbf24', fontWeight: 700, textDecoration: 'underline' }}>
                    Read updates
                </a>
            </div>
            <button
                type="button"
                onClick={close}
                aria-label="Close legal updates banner"
                style={{
                    position: 'absolute',
                    top: '6px',
                    right: '6px',
                    width: '44px',
                    height: '44px',
                    border: 'none',
                    background: 'transparent',
                    color: '#ffffff',
                    fontSize: '1.4rem',
                    lineHeight: 1,
                    cursor: 'pointer',
                }}
            >
                ×
            </button>
        </div>
    );
}
