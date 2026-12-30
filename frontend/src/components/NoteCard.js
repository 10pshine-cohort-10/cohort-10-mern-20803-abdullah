import React, { useEffect, useRef, useState } from 'react';
import './NoteCard.css';

const ICONS = {
  info: 'ri-calendar-line',
  purple: 'ri-cake-2-line',
  warning: 'ri-equalizer-line',
  danger: 'ri-edit-2-line',
  primary: 'ri-image-line',
  success: 'ri-chat-1-line',
};

function NoteCard({
  note,
  accent = 'info',
  pinned,
  favorite,
  shared,
  onView,
  onEdit,
  onDelete,
  onPin,
  onFavorite,
  onShare,
  onNotebook,
  onRemind,
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const close = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const formatDate = (value) => {
    if (!value) return '';
    return new Date(value).toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  // Strip HTML tags for preview and limit to 140 characters
  const stripHtml = (html) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const preview = stripHtml(note.content || 'No content yet').slice(0, 140);

  return (
    <article className={`np-note np-note-${accent}`}>
      <header className="np-note-head">
        <span className={`np-note-icon np-tone-${accent}`}>
          <i className={ICONS[accent] || ICONS.info} />
        </span>
        <div className="np-note-tools" ref={menuRef}>
          <button type="button" className="np-tool" onClick={onPin} title={pinned ? 'Unpin' : 'Pin'}>
            <i className="ri-pushpin-line" />
          </button>
          <button type="button" className="np-tool" onClick={onFavorite} title={favorite ? 'Unfavourite' : 'Favourite'}>
            <i className={favorite ? 'ri-heart-fill' : 'ri-heart-line'} />
          </button>
          <button type="button" className="np-tool" onClick={() => setOpen((value) => !value)} aria-label="Note actions">
            <i className="ri-more-fill" />
          </button>
          {open && (
            <div className="np-note-menu">
              <button type="button" onClick={onView}><i className="ri-eye-line" /> View</button>
              <button type="button" onClick={onEdit}><i className="ri-edit-line" /> Edit</button>
              <button type="button" onClick={onShare}><i className="ri-share-line" /> {shared ? 'Unshare' : 'Share'}</button>
              <button type="button" onClick={onRemind}><i className="ri-time-line" /> Reminder</button>
              <button type="button" onClick={() => onNotebook('Project Plans')}>Project Plans</button>
              <button type="button" onClick={() => onNotebook('Routine Notes')}>Routine Notes</button>
              <button type="button" onClick={() => onNotebook('Planning')}>Planning</button>
              <button type="button" className="danger" onClick={onDelete}><i className="ri-delete-bin-line" /> Move to trash</button>
            </div>
          )}
        </div>
      </header>
      <div className="np-note-body">
        <h4>{note.title || 'Untitled Note'}</h4>
        <p>{preview}</p>
        {note.tags && (
          <div className="np-note-tags">
            {note.tags.split(',').map((tag, index) => (
              <span key={index} className="np-tag">
                <i className="ri-price-tag-3-line"></i>
                {tag.trim()}
              </span>
            ))}
          </div>
        )}
      </div>
      <footer className={`np-note-foot np-tone-text-${accent}`}>
        <span><i className={shared ? 'ri-group-line' : 'ri-user-line'} /> {shared ? 'Shared' : 'Only You'}</span>
        <span><i className="ri-calendar-line" /> {formatDate(note.created_at)}</span>
      </footer>
    </article>
  );
}

export default NoteCard;
