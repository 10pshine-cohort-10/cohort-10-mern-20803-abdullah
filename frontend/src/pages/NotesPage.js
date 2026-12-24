import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import NoteCard from '../components/NoteCard';
import {
  addTag,
  deleteTag,
  loadMeta,
  moveToTrash,
  renameTag,
  restoreNote,
  setNotebook,
  setReminder,
  toggleFav,
  togglePin,
  toggleShared,
} from '../utils/noteMeta';
import './NotesPage.css';

const ACCENTS = ['info', 'purple', 'warning', 'danger', 'primary', 'success'];

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [meta, setMeta] = useState(loadMeta);
  const [tab, setTab] = useState('all');
  const [layout, setLayout] = useState('grid');
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState({ title: '', content: '' });
  const [saving, setSaving] = useState(false);
  const [activeNote, setActiveNote] = useState(null);
  const [tagName, setTagName] = useState('');
  const [rename, setRename] = useState(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const notebook = searchParams.get('notebook');
  const view = searchParams.get('view');
  const search = searchParams.get('search') || '';

  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      const url = params.toString() ? `/notes?${params}` : '/notes';
      const response = await api.get(url);
      setNotes(response.data.data || []);
      setError(null);
    } catch (err) {
      setError('Failed to load notes. Please try again.');
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const refreshMeta = (next) => setMeta(next);

  const visibleNotes = useMemo(() => {
    return notes.filter((note) => {
      const id = String(note.id);
      const inTrash = meta.trash.includes(id);
      if (view === 'bin') return inTrash;
      if (inTrash) return false;
      if (notebook && meta.notebooks[id] !== notebook) return false;
      if (view === 'reminder') return Boolean(meta.reminders[id]);
      if (tab === 'shared') return meta.shared.includes(id);
      if (tab === 'pin') return meta.pins.includes(id);
      if (tab === 'fav') return meta.favs.includes(id);
      if (view === 'tags' && searchParams.get('tag')) {
        const tag = searchParams.get('tag').toLowerCase();
        const blob = `${note.title} ${note.content}`.toLowerCase();
        return blob.includes(tag);
      }
      return true;
    });
  }, [notes, meta, view, notebook, tab, searchParams]);

  const pageTitle = notebook
    || (view === 'bin' && 'Bin')
    || (view === 'reminder' && 'Reminder')
    || (view === 'tags' && 'Tags')
    || 'Your Notes';

  const saveDraft = async (event) => {
    event.preventDefault();
    if (!draft.title.trim()) return;
    try {
      setSaving(true);
      await api.post('/notes', {
        title: draft.title.trim(),
        content: draft.content.trim(),
      });
      setDraft({ title: '', content: '' });
      setComposerOpen(false);
      await fetchNotes();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save the note.');
    } finally {
      setSaving(false);
    }
  };

  const removeNote = async (note) => {
    if (view === 'bin') {
      if (!window.confirm('Delete this note permanently?')) return;
      try {
        await api.delete(`/notes/${note.id}`);
        refreshMeta(restoreNote(note.id));
        setNotes((current) => current.filter((item) => item.id !== note.id));
      } catch (err) {
        setError('Could not delete that note.');
      }
      return;
    }
    refreshMeta(moveToTrash(note.id));
  };

  return (
    <div className="np-notes">
      <div className="np-write-bar">
        <button type="button" onClick={() => setComposerOpen((open) => !open)}>
          <i className={composerOpen ? 'ri-folder-line' : 'ri-edit-line'} />
          {composerOpen ? 'Folder' : 'Write Your Note'}
        </button>
        <button type="button" className="np-share-btn" onClick={() => navigate('/create')}>
          New note
        </button>
      </div>

      {composerOpen && (
        <form className="np-composer" onSubmit={saveDraft}>
          <input
            value={draft.title}
            onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
            placeholder="Note title"
            required
          />
          <textarea
            value={draft.content}
            onChange={(event) => setDraft((current) => ({ ...current, content: event.target.value }))}
            placeholder="Write your note"
            rows={5}
          />
          <div className="np-composer-actions">
            <button type="button" className="np-btn-ghost" onClick={() => setComposerOpen(false)}>Close</button>
            <button type="submit" className="np-btn-solid" disabled={saving}>{saving ? 'Saving' : 'Save'}</button>
          </div>
        </form>
      )}

      <section className="np-board">
        <div className="np-board-head">
          <h3>{pageTitle}</h3>
          {view !== 'bin' && view !== 'tags' && (
            <div className="np-board-tools">
              <div className="np-tabs" role="tablist">
                {[
                  ['all', 'All'],
                  ['shared', 'Shared Notes'],
                  ['pin', 'Pin Notes'],
                  ['fav', 'Favourite Notes'],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={tab === id}
                    className={tab === id ? 'active' : ''}
                    onClick={() => setTab(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="np-layout-toggle">
                <button type="button" className={layout === 'grid' ? 'active' : ''} onClick={() => setLayout('grid')} aria-label="Grid view">
                  <i className="ri-layout-grid-line" />
                </button>
                <button type="button" className={layout === 'list' ? 'active' : ''} onClick={() => setLayout('list')} aria-label="List view">
                  <i className="ri-list-check" />
                </button>
              </div>
            </div>
          )}
        </div>

        {view === 'tags' && (
          <div className="np-tag-panel">
            <form
              className="np-tag-form"
              onSubmit={(event) => {
                event.preventDefault();
                refreshMeta(addTag(tagName));
                setTagName('');
              }}
            >
              <input
                value={tagName}
                onChange={(event) => setTagName(event.target.value)}
                placeholder="Enter tag name"
              />
              <button type="submit" className="np-btn-solid">Create</button>
            </form>
            <ul>
              {meta.tags.map((tag) => (
                <li key={tag}>
                  <button type="button" className="np-tag-chip" onClick={() => navigate(`/notes?view=tags&tag=${encodeURIComponent(tag)}`)}>
                    <span>{tag.slice(0, 1)}</span>
                    {tag}
                  </button>
                  <button type="button" onClick={() => setRename(tag)} aria-label={`Rename ${tag}`}>
                    <i className="ri-edit-line" />
                  </button>
                  <button type="button" onClick={() => refreshMeta(deleteTag(tag))} aria-label={`Delete ${tag}`}>
                    <i className="ri-delete-bin-line" />
                  </button>
                </li>
              ))}
            </ul>
            {rename && (
              <form
                className="np-tag-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  refreshMeta(renameTag(rename, tagName || rename));
                  setRename(null);
                  setTagName('');
                }}
              >
                <input
                  value={tagName}
                  onChange={(event) => setTagName(event.target.value)}
                  placeholder={`Rename ${rename}`}
                />
                <button type="submit" className="np-btn-ghost">Save</button>
              </form>
            )}
          </div>
        )}

        {loading && <p className="np-status">Loading your notes...</p>}
        {error && (
          <div className="np-error">
            <p>{error}</p>
            <button type="button" onClick={fetchNotes}>Retry</button>
          </div>
        )}

        {!loading && !error && visibleNotes.length === 0 && (
          <div className="np-empty">
            <i className="ri-sticky-note-line" />
            <h4>{view === 'bin' ? 'Bin is empty' : 'No notes yet'}</h4>
            <p>{search ? 'Nothing matches that search.' : 'Write a note or create one from the sidebar.'}</p>
          </div>
        )}

        {!loading && !error && layout === 'grid' && visibleNotes.length > 0 && (
          <div className="np-grid">
            {visibleNotes.map((note, index) => (
              <NoteCard
                key={note.id}
                note={note}
                accent={ACCENTS[index % ACCENTS.length]}
                pinned={meta.pins.includes(String(note.id))}
                favorite={meta.favs.includes(String(note.id))}
                shared={meta.shared.includes(String(note.id))}
                onView={() => setActiveNote(note)}
                onEdit={() => navigate(`/edit/${note.id}`)}
                onDelete={() => removeNote(note)}
                onPin={() => refreshMeta(togglePin(note.id))}
                onFavorite={() => refreshMeta(toggleFav(note.id))}
                onShare={() => refreshMeta(toggleShared(note.id))}
                onNotebook={(name) => refreshMeta(setNotebook(note.id, name))}
                onRemind={() => {
                  const value = window.prompt('Reminder date (YYYY-MM-DD)', new Date().toISOString().slice(0, 10));
                  if (value) refreshMeta(setReminder(note.id, value));
                }}
              />
            ))}
          </div>
        )}

        {!loading && !error && layout === 'list' && visibleNotes.length > 0 && (
          <div className="np-table-wrap">
            <table className="np-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Permission</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visibleNotes.map((note) => (
                  <tr key={note.id}>
                    <td>
                      <strong>{note.title}</strong>
                      <span>{(note.content || '').slice(0, 80)}</span>
                    </td>
                    <td>{meta.shared.includes(String(note.id)) ? 'Shared' : 'Only You'}</td>
                    <td>{note.created_at ? new Date(note.created_at).toLocaleDateString() : ''}</td>
                    <td className="np-row-actions">
                      {view === 'bin' ? (
                        <button type="button" onClick={() => refreshMeta(restoreNote(note.id))}>Restore</button>
                      ) : (
                        <button type="button" onClick={() => navigate(`/edit/${note.id}`)}>Edit</button>
                      )}
                      <button type="button" onClick={() => removeNote(note)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {activeNote && (
        <div className="np-modal" role="dialog" aria-modal="true">
          <div className="np-modal-card">
            <header>
              <h3>{activeNote.title}</h3>
              <button type="button" onClick={() => setActiveNote(null)} aria-label="Close">
                <i className="ri-close-line" />
              </button>
            </header>
            <div 
              className="note-content-view"
              dangerouslySetInnerHTML={{ __html: activeNote.content || '<p class="text-muted">This note has no content yet.</p>' }}
            />
            <button type="button" className="np-btn-solid" onClick={() => navigate(`/edit/${activeNote.id}`)}>
              Edit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default NotesPage;
