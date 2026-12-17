import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../hooks/LanguageContext';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

const SERVICE_KEYS = ['incorp', 'tax', 'customs', 'psx', 'litigation', 'ev', 'energy', 'mining', 'fertilizer', 'ip'];

export default function Services() {
    const { t } = useLanguage();
    const [selected, setSelected] = useState(null);
    const reduceMotion = useReducedMotion();

    // Lock page scroll and close on Escape while the details are open
    useEffect(() => {
        if (!selected) return;
        document.body.style.overflow = 'hidden';
        const onKey = (e) => { if (e.key === 'Escape') setSelected(null); };
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [selected]);

    // Full text is "intro\n\nitem\nitem…"; older copies prefix items with "• "
    const [intro, ...rest] = selected ? t(`srv-${selected}-full`).split('\n\n') : [];
    const items = rest.join('\n').split('\n').map((l) => l.replace(/^•\s*/, '').trim()).filter(Boolean);
    const selectedNumber = selected ? String(SERVICE_KEYS.indexOf(selected) + 1).padStart(2, '0') : '';

    return (
        <section className="section-padding srv-section" id="services">
            <div className="container srv-layout">
                <header className="srv-head">
                    <div className="srv-head-rule" aria-hidden="true" />
                    <h2 className="section-title">{t('services-title')}</h2>
                    <p className="srv-lede">{t('services-subtitle')}</p>
                    <div className="srv-sectors-pill">{t('srv-sectors-label')}</div>
                </header>

                <div className="srv-table-wrap">
                    <div className="srv-table-head" aria-hidden="true">
                        <span>{t('srv-col-num')}</span>
                        <span>{t('srv-col-service')}</span>
                        <span className="srv-col-action-head">{t('srv-col-action')}</span>
                    </div>

                    <ul className="srv-list">
                        {SERVICE_KEYS.map((key, idx) => (
                            <li key={key} className="srv-row">
                                <span className="srv-num" aria-hidden="true">
                                    {String(idx + 1).padStart(2, '0')}
                                </span>
                                <div className="srv-main">
                                    <h3 className="srv-title">
                                        <button type="button" className="srv-open" onClick={() => setSelected(key)} aria-haspopup="dialog">
                                            {t(`srv-${key}-title`)}
                                        </button>
                                    </h3>
                                    <p className="srv-desc">{t(`srv-${key}-desc`)}</p>
                                </div>
                                <span className="srv-more" aria-hidden="true">
                                    <span>{t('srv-view')}</span>
                                    <ArrowRight size={14} className="srv-more-arrow" />
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <AnimatePresence>
                {selected && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            className="modal-content srv-dialog"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="srv-dialog-title"
                            initial={reduceMotion ? false : { y: 24, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={reduceMotion ? { opacity: 0 } : { y: 12, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="modal-close" onClick={() => setSelected(null)} aria-label={t('srv-close')} autoFocus>
                                <X size={22} />
                            </button>
                            <span className="srv-dialog-badge">{selectedNumber} / {String(SERVICE_KEYS.length).padStart(2, '0')}</span>
                            <h3 id="srv-dialog-title">{t(`srv-${selected}-title`)}</h3>
                            <p className="srv-dialog-intro">{intro}</p>
                            {items.length > 0 && (
                                <>
                                    <div className="srv-dialog-scope-label">{t('srv-dialog-scope')}</div>
                                    <ul className="srv-dialog-list">
                                        {items.map((item) => (
                                            <li key={item}>
                                                <CheckCircle2 size={16} className="srv-dialog-check" aria-hidden="true" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
