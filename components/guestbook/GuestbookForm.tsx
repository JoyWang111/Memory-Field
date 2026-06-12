"use client";

import { useState, type FormEvent } from "react";
import FormField from "@/components/ui/FormField";
import { api } from "@/lib/client-api";

interface GuestbookFormProps {
  onSubmitted: () => void;
}

export default function GuestbookForm({ onSubmitted }: GuestbookFormProps) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!message.trim()) {
      setError(true);
      return;
    }

    setSubmitting(true);
    setError(false);

    try {
      await api.guestbook.create({
        name: name.trim() || undefined,
        message: message.trim(),
        website,
      });
      setName("");
      setMessage("");
      setWebsite("");
      setSuccess(true);
      onSubmitted();
    } catch (err) {
      console.error(err);
      alert("提交失败，请重试");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-xl space-y-10">
      <input
        type="text"
        name="website"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <FormField label="Name (Optional)">
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Anonymous"
          className="form-input font-inter text-sm text-brown-gray"
        />
      </FormField>

      <FormField label="Message">
        <textarea
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setError(false);
            setSuccess(false);
          }}
          rows={5}
          placeholder="Share a thought..."
          className="form-input resize-none font-eb-garamond text-base leading-loose"
        />
        {error && (
          <p className="mt-2 font-inter text-xs text-terracotta">
            Please write a message before submitting.
          </p>
        )}
      </FormField>

      <div className="space-y-4">
        <button
          type="submit"
          disabled={submitting}
          className="ghost-button disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit"}
        </button>
        {success && (
          <p className="animate-fade-in font-eb-garamond text-base italic text-sage">
            Thank you — your note has been received.
          </p>
        )}
      </div>
    </form>
  );
}
