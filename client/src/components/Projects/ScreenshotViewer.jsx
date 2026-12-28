import React, { useEffect, useRef, useState } from 'react';
import Icon from '../common/Icon';

export default function ScreenshotViewer({ project, onClose }) {
  const dialog = useRef(null);
  const touchStart = useRef(null);
  const [index, setIndex] = useState(0);
  const { title, screenshots } = project;
  const current = screenshots[index];

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  function change(direction) {
    if (screenshots.length < 2) return;
    setIndex(previous => (previous + direction + screenshots.length) % screenshots.length);
  }

  return (
    <dialog ref={dialog} className="viewer" aria-labelledby="viewer-title" onClose={event => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') change(-1);
        if (event.key === 'ArrowRight') change(1);
      }}>
      <div className="viewer-content">
        <div className="viewer-top">
          <h3 id="viewer-title">{title}</h3>
          <button aria-label="Close screenshots" onClick={() => dialog.current.close()}><Icon name="close" /></button>
        </div>
        <div className="viewer-image"
          onTouchStart={event => { touchStart.current = event.touches[0].clientX; }}
          onTouchEnd={event => {
            if (touchStart.current === null) return;
            const distance = event.changedTouches[0].clientX - touchStart.current;
            touchStart.current = null;
            if (Math.abs(distance) > 45) change(distance > 0 ? -1 : 1);
          }}>
          <img key={current.src} src={current.src} alt={current.caption} />
        </div>
        <div className="viewer-bottom">
          <p aria-live="polite">{current.caption}</p>
          {screenshots.length > 1 && (
            <div className="viewer-controls">
              <button aria-label="Previous screenshot" onClick={() => change(-1)}><Icon name="left" /></button>
              <span>{index + 1} / {screenshots.length}</span>
              <button aria-label="Next screenshot" onClick={() => change(1)}><Icon name="right" /></button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
