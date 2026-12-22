import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MACHINERY_CATEGORIES_V2 as MACHINERY_CATEGORIES,
  MACHINERY_ITEMS_V2 as MACHINERY_ITEMS,
} from '../data/machineryCatalogueV2';

const DEFAULT_VISIBLE_PER_TAB = 6;

export default function MachineryCatalogue() {
  const [activeTab, setActiveTab] = useState(MACHINERY_CATEGORIES[0].id);
  const [expanded, setExpanded] = useState(false);
  const [showAllSections, setShowAllSections] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const dialogRef = useRef(null);
  const tabRefs = useRef([]);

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

  function handleSelectTab(categoryId, index) {
    setShowAllSections(false);
    setActiveTab(categoryId);
    setExpanded(false);
    const tabEl = tabRefs.current[index];
    tabEl?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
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

  function handleTabKeyDown(e, index) {
    const count = MACHINERY_CATEGORIES.length;
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = count - 1;
    if (nextIndex === null) return;
    e.preventDefault();
    const targetCategory = MACHINERY_CATEGORIES[nextIndex];
    handleSelectTab(targetCategory.id, nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  function handleDialogPointerDown(e) {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    dialog.dataset.pressedOutside = outside ? '1' : '0';
  }

  function handleDialogPointerUp(e) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.dataset.pressedOutside !== '1') return;
    dialog.dataset.pressedOutside = '0';
    const rect = dialog.getBoundingClientRect();
    const outside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (outside) setSelectedIndex(null);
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
            <p className="mcat__kicker">Facility Machinery Catalogue · {MACHINERY_ITEMS.length} Documented Units</p>
            <h2 id="mcat-h">
              E-waste recycling machinery guide.{' '}
              <span className="muted">Select a category to browse equipment units.</span>
            </h2>
          </div>

          <div className="mcat__toolbar">
            <div className="mcat__filters" role="tablist" aria-label="Machinery categories">
              {MACHINERY_CATEGORIES.map((category, index) => {
                const isSelected = !showAllSections && activeTab === category.id;
                const shortLabel = category.shortLabel || category.label;
                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`mcat-tab-${category.id}`}
                    type="button"
                    role="tab"
                    tabIndex={isSelected || (showAllSections && index === 0) ? 0 : -1}
                    aria-selected={isSelected}
                    className={`mcat__filter ${isSelected ? 'is-active' : ''}`}
                    onClick={() => handleSelectTab(category.id, index)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                  >
                    {shortLabel} <span>{countsByCategory[category.id] || 0}</span>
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

                <div className="mcat__grid">
                  {visibleItems.map((item) => (
                    <article key={item.number} className="mcat__card">
                      <button
                        type="button"
                        className="mcat__card-btn"
                        onClick={() => openItem(item.number)}
                        aria-label={`Inspect ${item.number}. ${item.name}`}
                      >
                        <div className={`mcat__media ${!item.image ? 'mcat__media--numbered' : ''}`}>
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.alt}
                              width="1152"
                              height="864"
                              loading="lazy"
                            />
                          ) : (
                            <div className="mcat__tile" aria-hidden="true">
                              <span className="mcat__tile-cat">
                                {category.shortLabel || category.label}
                              </span>
                              <span className="mcat__tile-num">{item.number}</span>
                            </div>
                          )}
                        </div>
                        <div className="mcat__body">
                          <div className="mcat__meta">
                            <span className="mcat__num">{item.number}</span>
                            <span className="mcat__zoom" aria-hidden="true">
                              Details
                            </span>
                          </div>
                          <h4 className="mcat__name">{item.name}</h4>
                          <p className="mcat__desc">{item.description}</p>
                          {item.metaBadge && <span className="mcat__badge">{item.metaBadge}</span>}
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
                        ? 'Show fewer units'
                        : `Show all ${allItems.length} ${(category.shortLabel || category.label).toLowerCase()} units`}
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
        closedby="any"
        aria-labelledby="mcat-dialog-title"
        onClose={() => setSelectedIndex(null)}
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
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

            <div className="mcat-dialog__scroll">
              <div className={`mcat-dialog__media ${!selectedItem.image ? 'mcat-dialog__media--numbered' : ''}`}>
                {selectedItem.image ? (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.alt}
                    width="1152"
                    height="864"
                  />
                ) : (
                  <div className="mcat__tile mcat__tile--lg" aria-hidden="true">
                    <span className="mcat__tile-cat">
                      {selectedCategory?.shortLabel || selectedCategory?.label}
                    </span>
                    <span className="mcat__tile-num">{selectedItem.number}</span>
                  </div>
                )}
              </div>

              <div className="mcat-dialog__details">
                <div className="mcat-dialog__title-row">
                  <h3 id="mcat-dialog-title">{selectedItem.name}</h3>
                  {selectedItem.metaBadge && <span className="mcat__badge">{selectedItem.metaBadge}</span>}
                </div>
                {selectedItem.purpose && (
                  <p className="mcat-dialog__detail-line">
                    <strong>Purpose:</strong> {selectedItem.purpose}
                  </p>
                )}
                {selectedItem.workingProcess?.length > 0 && (
                  <div className="mcat-dialog__block">
                    <p className="mcat-dialog__subhead">Working Process</p>
                    <ul className="mcat-dialog__list">
                      {selectedItem.workingProcess.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedItem.stackTable?.length > 0 && (
                  <div className="mcat-dialog__block">
                    <p className="mcat-dialog__subhead">GPCB CCA Reference – Process Emission Stacks</p>
                    <div className="mcat-stack-wrap">
                      <table className="mcat-stack-table">
                        <thead>
                          <tr>
                            <th scope="col">Stack ID</th>
                            <th scope="col">Connected Process</th>
                            <th scope="col">Stack Height</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedItem.stackTable.map((row) => (
                            <tr key={row.id}>
                              <td>{row.id}</td>
                              <td>{row.process}</td>
                              <td>{row.height}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                {selectedItem.recoveryNote && (
                  <p className="mcat-dialog__detail-line">
                    <strong>{selectedItem.recoveryLabel || 'Material Recovery'}:</strong> {selectedItem.recoveryNote}
                  </p>
                )}
                {selectedItem.benefits?.length > 0 && (
                  <div className="mcat-dialog__block">
                    <p className="mcat-dialog__subhead">Key Benefits</p>
                    <ul className="mcat-dialog__list">
                      {selectedItem.benefits.map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedItem.environmentNote && (
                  <p className="mcat-dialog__detail-line">
                    <strong>Environmental Protection:</strong> {selectedItem.environmentNote}
                  </p>
                )}
              </div>
            </div>

            <div className="mcat-dialog__footer">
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
