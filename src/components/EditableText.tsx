"use client";

import React, { useState, useRef, useEffect } from "react";
import { useEditMode } from "@/context/EditModeContext";
import { Pencil } from "lucide-react";

interface EditableTextProps {
  value: string;
  onChange: (val: string) => void;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  multiline?: boolean;
  placeholder?: string;
  stopPropagation?: boolean;
}

export default function EditableText({
  value,
  onChange,
  as: Tag = "span",
  className = "",
  multiline = false,
  placeholder = "Click to edit...",
  stopPropagation = false,
}: EditableTextProps) {
  const { isEditMode } = useEditMode();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  if (!isEditMode) {
    return <Tag className={className}>{value}</Tag>;
  }

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed !== value) {
      onChange(trimmed || value);
    }
    setEditing(false);
  };

  const startEditing = (e: React.MouseEvent) => {
    if (stopPropagation) {
      e.stopPropagation();
    }
    setDraft(value);
    setEditing(true);
  };

  if (editing) {
    const commonProps = {
      value: draft,
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => setDraft(e.target.value),
      onClick: (e: React.MouseEvent) => {
        if (stopPropagation) e.stopPropagation();
      },
      onBlur: commit,
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && (!multiline || e.metaKey || e.ctrlKey)) {
          e.preventDefault();
          commit();
        }
        if (e.key === "Escape") {
          setDraft(value);
          setEditing(false);
        }
      },
      className:
        "bg-gotham-bg/95 border border-bat-amber text-white rounded px-2.5 py-1.5 w-full outline-none shadow-[0_0_16px_rgba(245,197,24,0.2)] " +
        className,
      placeholder,
    };

    return multiline ? (
      <textarea
        ref={inputRef as React.RefObject<HTMLTextAreaElement>}
        rows={4}
        {...commonProps}
      />
    ) : (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        {...commonProps}
      />
    );
  }

  return (
    <Tag
      className={`${className} group/edit relative cursor-pointer border border-dashed border-bat-amber/40 hover:border-bat-amber bg-bat-amber/[0.03] hover:bg-bat-amber/[0.07] rounded px-1.5 py-0.5 -mx-1.5 transition-all duration-200`}
      onClick={startEditing}
      title="Click to edit inline"
    >
      {value || <span className="text-gray-500 italic">{placeholder}</span>}
      <Pencil
        size={11}
        className="inline-block ml-1.5 text-bat-amber/70 opacity-60 group-hover/edit:opacity-100 align-middle"
      />
    </Tag>
  );
}
