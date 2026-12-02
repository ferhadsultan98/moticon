"use client";

import { Bell, Download, Heart } from "@moticon/react";

export function DocsDemo() {
  return (
    <div className="motion-preview-surface flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-border px-6 py-10">
      <button type="button" className="btn btn-primary">
        <Bell size={17} /> Notifications
      </button>
      <button type="button" className="btn btn-secondary">
        <Download size={17} /> Download
      </button>
      <button type="button" className="btn btn-secondary px-3" aria-label="Save">
        <Heart size={17} />
      </button>
    </div>
  );
}
