import React from 'react';

// Homepage Legal Updates cards: real links to crawlable static article pages.
const UPDATES = [
    {
        href: '/legal-updates/company-registration-pakistan-chinese-overseas-investors/',
        tag: 'Overseas Investors',
        title: 'How Chinese and Overseas Investors Can Register a Company in Pakistan',
        text: 'Step-by-step SECP company registration guide: documents, NTN, bank account, SBP reporting and common mistakes.',
    },
    {
        href: '/legal-updates/secp-book-entry-shares-unlisted-companies/',
        tag: 'SECP Update',
        title: 'SECP Book-Entry Shares Rule for Unlisted Companies',
        text: 'Private companies must convert physical shares to CDS book-entry before share transfer and other transactions.',
    },
    {
        href: '/legal-updates/ubo-form-19-pakistan-secp/',
        tag: 'SECP Compliance',
        title: 'SECP UBO Registry and Form-19 in Pakistan',
        text: 'Companies must report ultimate beneficial owners holding 25% or more. Who files, which form, and penalties.',
    },
    {
        href: '/legal-updates/ifrs-18-pakistan-2027-secp/',
        tag: '2027 Update',
        title: 'IFRS 18 and IFRS 19 in Pakistan from 1 January 2027',
        text: 'SECP has adopted IFRS 18 and IFRS 19 for annual periods beginning on or after 1 January 2027.',
    },
];

export default function LegalUpdatesSection() {
    return (
        <section className="section-padding" id="legal-updates" aria-labelledby="legal-updates-title">
            <div className="container">
                <h2 id="legal-updates-title" className="section-title">Pakistan Legal Updates 2027</h2>
                <p className="section-subtitle text-muted" style={{ maxWidth: '760px', lineHeight: 1.8 }}>
                    New laws, SECP rules and practical guides for companies and overseas
                    investors in Pakistan, updated by The Law Nexus, Lahore.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginTop: '2rem' }}>
                    {UPDATES.map((u) => (
                        <article key={u.href} style={{ border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.25rem', background: '#ffffff' }}>
                            <p style={{ color: '#b45309', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 0.5rem' }}>{u.tag}</p>
                            <h3 style={{ margin: '0 0 0.5rem', lineHeight: 1.4 }}>
                                <a href={u.href} style={{ color: 'inherit', textDecoration: 'none' }}>{u.title}</a>
                            </h3>
                            <p className="text-muted" style={{ lineHeight: 1.7, margin: '0 0 1rem' }}>{u.text}</p>
                            <a href={u.href} style={{ fontWeight: 700 }}>Read update →</a>
                        </article>
                    ))}
                </div>
                <p style={{ marginTop: '1.5rem' }}>
                    <a href="/legal-updates-2027/" style={{ fontWeight: 700 }}>View all Legal Updates 2027 →</a>
                </p>
            </div>
        </section>
    );
}
