"use client";

import { useState, KeyboardEvent } from "react";
import { X } from "lucide-react";

interface TagInputProps {
  label?: string;
  placeholder?: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  variant?: "default" | "cormorant";
}

export default function TagInput({
  label,
  placeholder = "输入后按 Enter 添加",
  tags,
  onChange,
  variant = "default",
}: TagInputProps) {
  const [input, setInput] = useState("");

  const addTag = () => {
    const trimmed = input.trim();
    if (trimmed && !tags.includes(trimmed)) {
      onChange([...tags, trimmed]);
      setInput("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  const tagClass =
    variant === "cormorant"
      ? "inline-flex items-center gap-1.5 border border-brown-light px-3 py-1 font-cormorant text-brown-gray transition-colors duration-300 hover:bg-sage-light"
      : "inline-flex items-center gap-1.5 border border-warm-beige px-2.5 py-1 font-inter text-xs text-brown-light";

  return (
    <div className="space-y-3">
      {label && (
        <p className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light">
          {label}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className={tagClass}>
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="text-brown-light hover:text-brown-gray"
              aria-label={`删除 ${tag}`}
            >
              <X size={12} strokeWidth={1.5} />
            </button>
          </span>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder={placeholder}
        className="form-input font-inter text-sm"
      />
    </div>
  );
}
