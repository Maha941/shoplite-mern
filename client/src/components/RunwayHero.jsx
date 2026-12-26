import { useEffect, useMemo } from 'react';
import {
  RUNWAY_ITEMS_BY_ID,
  RUNWAY_LOOKS,
  RUNWAY_SECTION_ID,
} from '../data/runwayData';
import { defineRunwayElement } from './runwayElement';
import '../styles/runway.css';

const SECTION_STYLE = {
  '--rw-c-stage': '#ffffff',
  '--rw-c-panel': '#ffffff',
  '--rw-c-text': '#151413',
  '--rw-c-muted': '#66625c',
  '--rw-c-accent': '#0e0e0e',
  '--rw-c-on-accent': '#ffffff',
  '--rw-c-line': '#c8c8c8',
  '--rw-card': '#DFDFDF',
  '--rw-hf': 'var(--font-heading--family, inherit)',
  '--rw-hw': '400',
  '--rw-h-d': '46px',
  '--rw-h-m': '24px',
  '--rw-sub-d': '12px',
  '--rw-sub-m': '12px',
  '--rw-eyebrow-d': '11px',
  '--rw-eyebrow-m': '10px',
  '--rw-label-d': '10px',
  '--rw-label-m': '9px',
  '--rw-chip-d': '17px',
  '--rw-chip-m': '18px',
  '--rw-ph-d': '18px',
  '--rw-ph-m': '16px',
  '--rw-pt-size-d': '13px',
  '--rw-pt-size-m': '12px',
  '--rw-price-d': '12px',
  '--rw-price-m': '12px',
  '--rw-opt-d': '11px',
  '--rw-opt-m': '11px',
  '--rw-total-d': '16px',
  '--rw-total-m': '16px',
  '--rw-thumb-d': '92px',
  '--rw-thumb-m': '62px',
  '--rw-tag-top': '18px',
  '--rw-tag-left': '0px',
  '--rw-thumb-radius': '0px',
  '--rw-morph': '900ms',
  '--rw-bar-r': '20px',
  '--rw-panel-w': '380px',
  '--rw-panel-pad-d': '32px',
  '--rw-radius': '0px',
  '--rw-max': 'none',
  '--rw-speed': '5s',
  '--rw-ax': '40%',
  '--rw-btn-radius': '0px',
  '--rw-pill-radius': '30px',
  '--rw-add-radius': '20px',
};

function buildRunwayInnerHTML() {
  const esc = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const actorsHtml = RUNWAY_LOOKS.map(
    (look, i) => `
      <div class="rw__model" data-rw-model data-index="${i}" aria-hidden="true">
        <span class="rw__shadow"></span>
        <div class="rw__figure" style="--rw-ar: 0.5625">
          <div class="rw__art">
            <img
              src="${look.image640}"
              sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px"
              loading="eager"
              decoding="async"
              width="640"
              height="1138"
              draggable="false"
              data-model-image
              alt="${esc(look.name)}"
            />
            <button
              type="button"
              class="rw__hit"
              data-rw-go="${i}"
              aria-label="Look ${i + 1}: ${esc(look.name)}"
              tabindex="-1"
            ></button>
          </div>
        </div>
      </div>`
  ).join('');

  const heroesHtml = RUNWAY_LOOKS.map((look, i) => {
    const pinsHtml = look.pieces
      .map((piece, pIdx) => {
        const prod = RUNWAY_ITEMS_BY_ID[piece.productId];
        const n = pIdx + 1;
        return `
          <button
            type="button"
            class="rw__pin"
            data-rw-pin="${n}"
            data-tip="${esc(prod.name)}"
            style="left:${piece.x}; top:${piece.y}; --pi:${n}"
            aria-label="${n}: ${esc(prod.name)}"
            tabindex="-1"
          >
            <span class="rw__pin-dot">${n}</span>
          </button>`;
      })
      .join('');

    return `
      <div
        class="rw__hero${i === 0 ? ' is-on' : ''}"
        data-rw-hero
        data-index="${i}"
        data-name="${esc(look.name)}"
        data-label="Look ${i + 1}: ${esc(look.name)}"
        data-probe="${look.image640}"
        data-hd-src="${look.image1080}"
        aria-hidden="${i === 0 ? 'false' : 'true'}"
      >
        <div class="rw__morph">
          <span class="rw__shadow"></span>
          <div class="rw__figure" style="--rw-ar: 0.5625">
            <div class="rw__art">
              <img
                src="${look.image640}"
                sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px"
                loading="eager"
                decoding="async"
                width="640"
                height="1138"
                draggable="false"
                data-model-image
                alt="${esc(look.name)}"
              />
              <button
                type="button"
                class="rw__zoom"
                data-rw-zoom
                aria-label="View look: ${esc(look.name)}"
                tabindex="${i === 0 ? '0' : '-1'}"
              ></button>
              <div class="rw__pins">${pinsHtml}</div>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');

  const ticksHtml = RUNWAY_LOOKS.map(
    (look, i) => `
      <button
        type="button"
        class="rw__tick"
        data-rw-tick="${i}"
        aria-current="${i === 0 ? 'true' : 'false'}"
        aria-label="Look ${i + 1}: ${esc(look.name)}"
      >
        <span class="rw__tick-bar"></span>
        <span class="rw__tick-label">${look.num}<span class="rw__tick-name">&nbsp;&nbsp;${esc(look.name)}</span></span>
      </button>`
  ).join('');

  const panelsHtml = RUNWAY_LOOKS.map((look, i) => {
    const itemsHtml = look.pieces
      .map((piece, pIdx) => {
        const prod = RUNWAY_ITEMS_BY_ID[piece.productId];
        const n = pIdx + 1;
        const pickerId = `Picker-${RUNWAY_SECTION_ID}-look_${look.key}-${n}`;
        const radioName = `Opt-${RUNWAY_SECTION_ID}-look_${look.key}-${n}-1`;
        const pillsHtml = prod.sizes
          .map(
            (sz, sIdx) => `
              <label class="rw__pill">
                <input
                  type="radio"
                  name="${radioName}"
                  value="${esc(sz)}"
                  data-rw-option="0"
                  ${sIdx === 0 ? 'checked' : ''}
                />
                <span class="rw__pill-label">${esc(sz)}</span>
              </label>`
          )
          .join('');

        return `
          <li class="rw__item" data-rw-card="${n}" data-product-id="rw-${prod.id}" style="--i:${n}" data-title="${esc(prod.name)}">
            ${piece.tag ? `<span class="rw__tag"><span class="rw__tag-text">${esc(piece.tag)}</span></span>` : ''}
            <button
              type="button"
              class="rw__media"
              data-rw-add
              aria-controls="${pickerId}"
              tabindex="-1"
              aria-hidden="true"
              style="padding:0;border:0;width:100%;cursor:pointer;text-align:left;"
            >
              <img
                src="${prod.image}"
                width="${prod.imgW}"
                height="${prod.imgH}"
                loading="lazy"
                decoding="async"
                alt=""
              />
              <span class="rw__num">${n}</span>
            </button>
            <div class="rw__info">
              <span class="rw__type">${esc(prod.vendor)}</span>
              <button
                type="button"
                class="rw__name"
                data-rw-add
                aria-controls="${pickerId}"
                style="padding:0;border:0;background-color:transparent;cursor:pointer;text-align:left;"
              >${esc(prod.name)}</button>
              <span class="rw__price"><span>${prod.priceFormatted}</span></span>
            </div>
            <button
              type="button"
              class="rw__add"
              data-rw-add
              aria-expanded="false"
              aria-controls="${pickerId}"
              aria-label="Add to bag: ${esc(prod.name)}"
              data-add-label="Add to bag: ${esc(prod.name)}"
              data-added-label="Added to bag: ${esc(prod.name)}"
            >
              <svg class="rw__ico-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
                <path d="M12 4v16M4 12h16" />
              </svg>
              <svg class="rw__ico-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M4.5 12.5l5 5L19.5 7" />
              </svg>
              <svg class="rw__ico-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M12 3a9 9 0 1 1-9 9" />
              </svg>
            </button>
            <div class="rw__picker" id="${pickerId}" data-rw-picker hidden>
              <div class="rw__picker-head">
                <img
                  class="rw__picker-thumb"
                  src="${prod.image}"
                  width="${prod.mImgW}"
                  height="${prod.mImgH}"
                  loading="lazy"
                  decoding="async"
                  alt=""
                />
                <div class="rw__picker-meta">
                  <span class="rw__picker-title">${esc(prod.name)}</span>
                  <span class="rw__picker-price">${prod.priceFormatted}</span>
                </div>
                <button
                  type="button"
                  class="rw__picker-close"
                  data-rw-pick-close
                  aria-label="Close size picker"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                </button>
              </div>
              <fieldset class="rw__opt">
                <legend class="rw__opt-name">${esc(prod.optionName)}</legend>
                <div class="rw__values">${pillsHtml}</div>
              </fieldset>
              <script type="application/json" data-rw-variants>${JSON.stringify(prod.variants)}</script>
              <button type="button" class="rw__confirm" data-rw-confirm>
                <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
                <span class="rw__sr"> &mdash; ${esc(prod.name)}</span>
              </button>
            </div>
          </li>`;
      })
      .join('');

    return `
      <div class="rw__look-panel${i === 0 ? ' is-in' : ''}" data-rw-panel="${i}"${i === 0 ? '' : ' hidden'}>
        <div class="rw__mhead">
          <span class="rw__mhead-title">${esc(look.name)}</span>
          <span class="rw__label">3 pieces</span>
        </div>
        <ul class="rw__items" role="list">${itemsHtml}</ul>
        <div class="rw__bundle has-rule">
          <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p>
          <div class="rw__bundle-row">
            <div class="rw__bundle-copy">
              <span class="rw__bundle-title">Complete the look</span>
              <span class="rw__bundle-note">Bundle all 3 and save 10%</span>
            </div>
            <div class="rw__bundle-price">
              <s>$547.00</s>
              <strong>$492.30</strong>
            </div>
          </div>
          <button type="button" class="rw__cta" data-rw-all>
            <span class="rw__cta-add">Add full look to bag</span>
            <span class="rw__cta-m">Add full look &mdash; $492.30</span>
            <span class="rw__cta-done">Full look in your bag</span>
            <svg class="rw__cta-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M1 7h24M19 1l6 6-6 6" />
            </svg>
            <svg class="rw__cta-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M12 3a9 9 0 1 1-9 9" />
            </svg>
          </button>
        </div>
        <template data-rw-pieces-text>3 pieces</template>
      </div>`;
  }).join('');

  return `
    <div class="rw__sticky">
      <div class="rw__grid">
        <div class="rw__left">
          <div class="rw__head">
            <div class="rw__intro">
              <h2 class="rw__title">Try the Look.</h2>
              <p class="rw__sub">Six looks, styled head to toe. Tap a pin to see the piece.</p>
            </div>
            <span class="rw__sr" aria-live="polite" aria-atomic="true" data-rw-live></span>
          </div>

          <div
            class="rw__stage"
            data-rw-stage
            tabindex="0"
            role="region"
            aria-roledescription="carousel"
            aria-label="Try the Look. — use arrow keys or swipe to change look"
          >
            <div class="rw__actors" data-rw-actors>${actorsHtml}</div>
            <div class="rw__heroes" data-rw-heroes>${heroesHtml}</div>
            <span class="rw__sweep" aria-hidden="true"></span>
            <span class="rw__cursor" data-rw-cursor aria-hidden="true">
              <span class="rw__cursor-in">
                <span class="rw__cursor-label rw__cursor-drag">Drag</span>
                <span class="rw__cursor-label rw__cursor-view">View</span>
              </span>
            </span>
            <span class="rw__walk" aria-hidden="true"><span class="rw__walk-line"></span></span>
          </div>

          <div class="rw__controls">
            <button type="button" class="rw__icon" data-rw-prev aria-label="Previous look">
              <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M25 7H1M7 1L1 7l6 6" />
              </svg>
            </button>
            <div class="rw__ticks">${ticksHtml}</div>
            <button type="button" class="rw__icon rw__auto" data-rw-auto aria-pressed="false" aria-label="Autoplay">
              <svg class="rw__ico-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l12.5-7.5z" />
              </svg>
              <svg class="rw__ico-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z" />
              </svg>
            </button>
            <button type="button" class="rw__icon" data-rw-next aria-label="Next look">
              <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M1 7h24M19 1l6 6-6 6" />
              </svg>
            </button>
          </div>

          <div class="rw__lb" data-rw-lb data-word="Look" role="region" aria-label="View look" aria-hidden="true">
            <div class="rw__lb-stage" data-rw-lb-stage></div>
            <div class="rw__lb-top">
              <p class="rw__lb-cap">
                <span class="rw__lb-kicker" data-rw-lb-kicker></span>
                <span class="rw__lb-name" data-rw-lb-name></span>
              </p>
              <button type="button" class="rw__lb-close" data-rw-zoom-close aria-label="Close">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>
            </div>
            <p class="rw__lb-hint">Tap a dot to shop the piece</p>
          </div>
        </div>

        <aside class="rw__panel has-rule" aria-label="In this look">
          <div class="rw__panel-inner">
            <div class="rw__panel-head">
              <h3 class="rw__panel-title">In this look</h3>
              <span class="rw__label" data-rw-pieces>3 pieces</span>
            </div>
            ${panelsHtml}
          </div>
        </aside>
      </div>
    </div>
  `;
}

export default function RunwayHero() {
  useEffect(() => {
    defineRunwayElement();
  }, []);

  const html = useMemo(() => buildRunwayInnerHTML(), []);

  return (
    <runway-section
      id={`Runway-${RUNWAY_SECTION_ID}`}
      class="rw rw--add-icon rw--popup rw--list has-dividers has-border"
      data-feel="balanced"
      data-blur="true"
      data-mblur="true"
      data-style="ring"
      data-mstyle="classic"
      data-fit="true"
      data-height-mode="original"
      data-height-vh="100"
      data-mheight-mode="custom"
      data-mheight-vh="109"
      data-reflect="false"
      data-autoplay="true"
      data-speed="5000"
      data-after-add="stay"
      data-bundle-code=""
      data-msg-choose="Pick a size for: [items]"
      data-msg-error="Couldn’t add to bag. Please try again."
      data-msg-soldout="Sold out"
      style={SECTION_STYLE}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
