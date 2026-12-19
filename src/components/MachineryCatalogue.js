import { useEffect, useMemo, useRef, useState } from 'react';
import { MACHINERY_CATEGORIES, MACHINERY_ITEMS } from '../data/machineryCatalogue';

const DEFAULT_VISIBLE_PER_TAB = 6;

export default function MachineryCatalogue() {
  const [activeTab, setActiveTab] = useState(MACHINERY_CATEGORIES[0].id);
  const [expanded, setExpanded] = useState(false);
  const [showAllSections, setShowAllSections] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const dialogRef = useRef(null);

  const countsByCategory = useMemo(() => {
    const counts = {};
    for (const item of MACHINERY_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const visibleCategories = useMemo(() => {
    if (showAllSections) return MACHINERY_CATEGORIES;
    return MACHINERY_CATEGORIES.filter((cat) => cat.id === activeTab);
  }, [activeTab, showAllSections]);

  const selectedItem = selectedIndex !== null ? MACHINERY_ITEMS[selectedIndex] : null;
  const selectedCategory = selectedItem
    ? MACHINERY_CATEGORIES.find((cat) => cat.id === selectedItem.category)
    : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    function handleKeyDown(e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % MACHINERY_ITEMS.length));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + MACHINERY_ITEMS.length) % MACHINERY_ITEMS.length
        );
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  function handleSelectTab(categoryId) {
    setShowAllSections(false);
    setActiveTab(categoryId);
    setExpanded(false);
  }

  function handleToggleAllSections() {
    setShowAllSections((prev) => {
      const next = !prev;
      setExpanded(next);
      return next;
    });
  }

  function openItem(itemNumber) {
    const idx = MACHINERY_ITEMS.findIndex((entry) => entry.number === itemNumber);
    if (idx !== -1) setSelectedIndex(idx);
  }

  function stepSelected(delta) {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + MACHINERY_ITEMS.length) % MACHINERY_ITEMS.length;
    });
  }

  function handleDialogBackdropClick(e) {
    if (e.target === dialogRef.current) {
      setSelectedIndex(null);
    }
  }

  return (
    <section
      className="section ground-surface mcat"
      id="machinery-catalogue"
      aria-labelledby="mcat-h"
    >
      <div className="wrap">
        <div className="mcat__header">
          <div className="mcat__intro">
            <p className="mcat__kicker">Facility Machinery Catalogue · 30 Equipment Units</p>
            <h2 id="mcat-h">
              E-waste recycling machinery guide.{' '}
              <span className="muted">Select a category to browse equipment units.</span>
            </h2>
          </div>

          <div className="mcat__toolbar">
            <div className="mcat__filters" role="tablist" aria-label="Machinery categories">
              {MACHINERY_CATEGORIES.map((category) => {
                const isSelected = !showAllSections && activeTab === category.id;
                return (
                  <button
                    key={category.id}
                    id={`mcat-tab-${category.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`mcat-panel-${category.id}`}
                    className={`mcat__filter ${isSelected ? 'is-active' : ''}`}
                    onClick={() => handleSelectTab(category.id)}
                  >
                    {category.label.replace(' Equipment', '').replace(' Machinery', '')}{' '}
                    <span>{countsByCategory[category.id] || 0}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="mcat__expand-all"
              aria-expanded={showAllSections}
              onClick={handleToggleAllSections}
            >
              {showAllSections ? 'Collapse to tabs' : `Expand all ${MACHINERY_ITEMS.length}`}
            </button>
          </div>
        </div>

        <div className="mcat__groups">
          {visibleCategories.map((category) => {
            const allItems = MACHINERY_ITEMS.filter((item) => item.category === category.id);
            const canCollapse = !showAllSections && allItems.length > DEFAULT_VISIBLE_PER_TAB;
            const visibleItems =
              canCollapse && !expanded ? allItems.slice(0, DEFAULT_VISIBLE_PER_TAB) : allItems;
            const isTwoUp = category.id === 'weighing';

            return (
              <div
                key={category.id}
                className="mcat__group"
                id={`mcat-panel-${category.id}`}
                role={showAllSections ? undefined : 'tabpanel'}
                aria-labelledby={showAllSections ? `mcat-group-${category.id}` : `mcat-tab-${category.id}`}
              >
                <div className="mcat__group-head">
                  <div>
                    <span className="mcat__range">Equipment {category.range}</span>
                    <h3 id={`mcat-group-${category.id}`} className="mcat__group-title">
                      {category.label}
                    </h3>
                  </div>
                  <p className="mcat__group-summary">{category.summary}</p>
                </div>

                <div className={`mcat__grid ${isTwoUp ? 'mcat__grid--two' : ''}`}>
                  {visibleItems.map((item) => (
                    <article key={item.number} className="mcat__card">
                      <button
                        type="button"
                        className="mcat__card-btn"
                        onClick={() => openItem(item.number)}
                        aria-label={`Inspect ${item.number}. ${item.name}`}
                      >
                        <div className={`mcat__media ${!item.image ? 'mcat__media--placeholder' : ''}`}>
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.alt}
                              width="1152"
                              height="864"
                              loading="lazy"
                            />
                          ) : (
                            <div className="mcat__placeholder" aria-hidden="true">
                              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                                <rect x="3" y="4" width="18" height="16" rx="2" />
                                <circle cx="8.5" cy="9.5" r="1.5" />
                                <path d="M21 15l-4.5-4.5L9 18" />
                              </svg>
                              <span className="mcat__placeholder-label">Studio photo queued</span>
                            </div>
                          )}
                        </div>
                        <div className="mcat__body">
                          <div className="mcat__meta">
                            <span className="mcat__num">{item.number}</span>
                            <span className="mcat__zoom" aria-hidden="true">
                              {item.image ? 'Inspect' : 'Details'}
                            </span>
                          </div>
                          <h4 className="mcat__name">{item.name}</h4>
                          <p className="mcat__desc">{item.description}</p>
                        </div>
                      </button>
                    </article>
                  ))}
                </div>

                {canCollapse && (
                  <div className="mcat__more">
                    <button
                      type="button"
                      className="btn btn--secondary"
                      aria-expanded={expanded}
                      onClick={() => setExpanded((prev) => !prev)}
                    >
                      {expanded
                        ? `Show fewer units`
                        : `Show all ${allItems.length} ${category.label
                            .replace(' Equipment', '')
                            .replace(' Machinery', '')
                            .toLowerCase()} units`}
                    </button>
                    <span className="mcat__more-note">
                      Showing {visibleItems.length} of {allItems.length}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="mcat-dialog"
        aria-labelledby="mcat-dialog-title"
        onClose={() => setSelectedIndex(null)}
        onClick={handleDialogBackdropClick}
      >
        {selectedItem && (
          <div className="mcat-dialog__panel">
            <div className="mcat-dialog__top">
              <div className="mcat-dialog__crumbs">
                <span className="mcat__num">
                  {selectedItem.number} / {String(MACHINERY_ITEMS.length).padStart(2, '0')}
                </span>
                <span className="mcat-dialog__cat">{selectedCategory?.label}</span>
              </div>
              <button
                type="button"
                className="mcat-dialog__close"
                aria-label="Close equipment view"
                onClick={() => setSelectedIndex(null)}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path
                    d="M4 4l10 10M14 4L4 14"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className={`mcat-dialog__media ${!selectedItem.image ? 'mcat-dialog__media--placeholder' : ''}`}>
              {selectedItem.image ? (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  width="1152"
                  height="864"
                />
              ) : (
                <div className="mcat__placeholder mcat__placeholder--lg">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <circle cx="8.5" cy="9.5" r="1.5" />
                    <path d="M21 15l-4.5-4.5L9 18" />
                  </svg>
                  <span className="mcat__placeholder-label">Studio photograph queued for generation</span>
                </div>
              )}
            </div>

            <div className="mcat-dialog__footer">
              <div className="mcat-dialog__copy">
                <h3 id="mcat-dialog-title">{selectedItem.name}</h3>
                <p>{selectedItem.description}</p>
              </div>
              <div className="mcat-dialog__nav">
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => stepSelected(-1)}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => stepSelected(1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
