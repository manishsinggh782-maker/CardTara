'use client';

import React, { useState } from 'react';
import {
  FolderOpen,
  Pencil,
  Trash2,
  Check,
  X,
  HardDrive,
  Paintbrush,
} from 'lucide-react';
import { SavedArtworkRecord } from '@/lib/coloring/indexedDbStorage';

export function SavedArtworkLibrary({
  artworks,
  onOpenArtwork,
  onRenameArtwork,
  onDeleteArtwork,
}: {
  artworks: SavedArtworkRecord[];
  onOpenArtwork: (record: SavedArtworkRecord) => void;
  onRenameArtwork: (id: string, newName: string) => void;
  onDeleteArtwork: (id: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  if (artworks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-8 text-center">
        <FolderOpen className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
        <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
          No saved artwork yet
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-md mx-auto">
          Click Save inside the coloring editor anytime to store your progress locally in your browser.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <HardDrive className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          Saved artwork is stored only in this browser&apos;s IndexedDB storage — never sent to a server.
        </span>
        <span className="tabular-nums font-semibold">
          {artworks.length} {artworks.length === 1 ? 'artwork' : 'artworks'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {artworks.map((item) => {
          const isEditing = editingId === item.id;
          const isDeleting = confirmDeleteId === item.id;

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 flex flex-col gap-3"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.thumbnailDataUrl}
                  alt={item.name}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
              </div>

              <div className="space-y-2">
                {isEditing ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          onRenameArtwork(item.id, draftName);
                          setEditingId(null);
                        } else if (e.key === 'Escape') {
                          setEditingId(null);
                        }
                      }}
                      autoFocus
                      className="flex-1 min-w-0 px-2.5 py-1.5 text-xs rounded-lg border border-indigo-400 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        onRenameArtwork(item.id, draftName);
                        setEditingId(null);
                      }}
                      aria-label="Save artwork name"
                      className="p-1.5 rounded-lg bg-emerald-600 text-white cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      aria-label="Cancel rename"
                      className="p-1.5 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-zinc-950 dark:text-white truncate">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {item.mode === 'custom' ? 'Uploaded Photo' : 'SVG Template'} ·{' '}
                        {new Date(item.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(item.id);
                        setDraftName(item.name);
                      }}
                      title="Rename artwork"
                      aria-label={`Rename ${item.name}`}
                      className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {isDeleting ? (
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3 py-2">
                    <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                      Delete saved art?
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteArtwork(item.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenArtwork(item)}
                      className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Paintbrush className="w-3.5 h-3.5" />
                      Continue Coloring
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      aria-label={`Delete ${item.name}`}
                      className="min-h-[40px] min-w-[40px] rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-zinc-500 hover:text-rose-600 inline-flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
