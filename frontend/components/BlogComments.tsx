"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Comment {
  id: number;
  commenterName: string;
  comment: string;
  createdAt: string;
}

export default function BlogComments({ slug }: { slug: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [commenterName, setCommenterName] = useState("");
  const [commenterEmail, setCommenterEmail] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  useEffect(() => {
    api.get<Comment[]>(`/api/blog/${slug}/comments`).then(setComments).catch(() => setComments([]));
  }, [slug]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      await api.post(`/api/blog/${slug}/comments`, { commenterName, commenterEmail, comment });
      setStatus("done");
      setComment("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mt-14">
      <h2 className="font-display text-xl font-semibold text-hfi-green-700 mb-4">Comments</h2>

      {comments.length > 0 && (
        <div className="space-y-4 mb-8">
          {comments.map((c) => (
            <div key={c.id} className="card-hfi p-4">
              <p className="font-medium text-hfi-green-700 text-sm">{c.commenterName}</p>
              <p className="text-sm text-gray-600 mt-1">{c.comment}</p>
            </div>
          ))}
        </div>
      )}

      {status === "done" ? (
        <p className="text-sm text-gray-500">Thanks — your comment is awaiting moderation.</p>
      ) : (
        <form onSubmit={handleSubmit} className="card-hfi p-5 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input required placeholder="Name" value={commenterName} onChange={(e) => setCommenterName(e.target.value)}
              className="rounded-lg border border-gray-300 p-2.5 text-sm focus-ring" />
            <input type="email" placeholder="Email (optional)" value={commenterEmail} onChange={(e) => setCommenterEmail(e.target.value)}
              className="rounded-lg border border-gray-300 p-2.5 text-sm focus-ring" />
          </div>
          <textarea required rows={3} placeholder="Add a comment…" value={comment} onChange={(e) => setComment(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-2.5 text-sm focus-ring" />
          <button type="submit" disabled={status === "loading"} className="btn-outline text-sm">
            {status === "loading" ? "Posting…" : "Post comment"}
          </button>
          {status === "error" && <p className="text-hfi-orange-500 text-xs">Something went wrong — please try again.</p>}
        </form>
      )}
    </div>
  );
}
