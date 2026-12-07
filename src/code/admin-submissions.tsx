"use client";

import * as React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Download, Eye, RefreshCw, Search, Trash2, X } from "lucide-react";

/**
 * Save as: code/admin-submissions.tsx
 * Used by code/admin-portal.tsx for the Applications, Contact Messages and
 * Partner Inquiries sidebar pages. It reuses the portal's own CSS classes and
 * its login token, so there is no second sign-in.
 */

export type SubmissionKind = "Applications" | "Contact Messages" | "Partner Inquiries";

type Row = Record<string, any> & { id: number };

type Props = {
  kind: SubmissionKind;
  base: string;
  token: string;
  request: (path: string, options?: RequestInit) => Promise<any>;
  notify: (message: string) => void;
};

type FileDef = { field: string; path: string; label: string; fallbackName: string };

const CONFIG: Record<
  SubmissionKind,
  {
    title: string;
    subtitle: string;
    endpoint: string;
    empty: string;
    columns: { title: string; keys: string[]; date?: boolean }[];
    files: FileDef[];
  }
> = {
  "Contact Messages": {
    title: "Contact Messages",
    subtitle: "Messages sent through the contact form on the BeOnline website.",
    endpoint: "/admin/contact-messages",
    empty: "No contact messages yet.",
    columns: [
      { title: "Name", keys: ["name", "full_name"] },
      { title: "Email", keys: ["email"] },
      { title: "Subject", keys: ["subject", "message"] },
      { title: "Received", keys: ["created_at"], date: true },
    ],
    files: [],
  },
  "Partner Inquiries": {
    title: "Partner Inquiries",
    subtitle: "Partnership enquiries and company profiles sent through the partner form.",
    endpoint: "/admin/partner-inquiries",
    empty: "No partner inquiries yet.",
    columns: [
      { title: "Company", keys: ["company_name", "company", "organization", "name"] },
      { title: "Contact person", keys: ["contact_person", "contact_name", "full_name", "name"] },
      { title: "Email", keys: ["email"] },
      { title: "Received", keys: ["created_at"], date: true },
    ],
    files: [
      {
        field: "document_path",
        path: "document",
        label: "Company profile",
        fallbackName: "company-profile.pdf",
      },
    ],
  },
  Applications: {
    title: "Job Applications",
    subtitle: "Applications sent through the careers page, with CVs and cover letters.",
    endpoint: "/admin/job-applications",
    empty: "No job applications yet.",
    columns: [
      { title: "Applicant", keys: ["full_name", "name"] },
      { title: "Position", keys: ["position", "job_title", "job_vacancy_title", "vacancy_title", "role"] },
      { title: "Email", keys: ["email"] },
      { title: "Received", keys: ["created_at"], date: true },
    ],
    files: [
      { field: "cv_path", path: "cv", label: "CV", fallbackName: "cv.pdf" },
      {
        field: "cover_letter_path",
        path: "cover-letter",
        label: "Cover letter",
        fallbackName: "cover-letter.pdf",
      },
    ],
  },
};

const HIDDEN_FIELDS = ["cv_path", "cover_letter_path", "document_path", "updated_at"];

function pick(row: Row, keys: string[]) {
  for (const key of keys) {
    const value = row[key];
    if (value !== undefined && value !== null && value !== "") return String(value);
  }
  return "—";
}

function fmt(key: string, value: any) {
  if (value === null || value === undefined || value === "") return "—";
  if (key.endsWith("_at")) {
    const d = new Date(value);
    if (!isNaN(d.getTime())) return d.toLocaleString();
  }
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return typeof value === "object" ? JSON.stringify(value) : String(value);
}

function labelFor(key: string) {
  const text = key.replace(/_/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Show a file button unless the API says there is definitely no file.
function hasFile(row: Row, field: string) {
  return !(field in row) || Boolean(row[field]);
}

function SubmissionsInner({ kind, base, token, request, notify }: Props) {
  const cfg = CONFIG[kind];
  const requestRef = useRef(request);
  requestRef.current = request;

  const [rows, setRows] = useState<Row[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Row | null>(null);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await requestRef.current(`${cfg.endpoint}?page=${page}&per_page=50`);
      const list = Array.isArray(response?.data) ? response.data : response?.data?.data || [];
      setRows(list);
      setLastPage(Number(response?.meta?.last_page || 1));
      setTotal(Number(response?.meta?.total ?? list.length));
    } catch (e: any) {
      setError(e.message || "Could not load this list.");
    } finally {
      setLoading(false);
    }
  }, [cfg.endpoint, page]);

  useEffect(() => {
    setPage(1);
    setSearch("");
    setSelected(null);
  }, [kind]);

  useEffect(() => {
    load();
  }, [load]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      Object.values(row).some((v) => typeof v !== "object" && String(v ?? "").toLowerCase().includes(q)),
    );
  }, [rows, search]);

  async function download(row: Row, file: FileDef) {
    setWorking(`${row.id}-${file.path}`);
    setError("");
    try {
      const response = await fetch(`${base}${cfg.endpoint}/${row.id}/${file.path}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });

      if (!response.ok) {
        const json = await response.json().catch(() => ({}));
        throw new Error(
          response.status === 404
            ? `No ${file.label.toLowerCase()} was uploaded for this entry.`
            : json.message || `Download failed (${response.status}).`,
        );
      }

      const disposition = response.headers.get("content-disposition") || "";
      const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(disposition);
      const filename = match ? decodeURIComponent(match[1]) : file.fallbackName;

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (e: any) {
      setError(e.message || "Download failed.");
    } finally {
      setWorking("");
    }
  }

  async function remove(row: Row) {
    const extra = cfg.files.length ? " Any uploaded files will be deleted too." : "";
    if (!window.confirm(`Delete this entry permanently?${extra}`)) return;

    setWorking(`${row.id}-delete`);
    setError("");
    try {
      await requestRef.current(`${cfg.endpoint}/${row.id}`, { method: "DELETE" });
      notify("Entry deleted");
      setSelected(null);
      await load();
    } catch (e: any) {
      setError(e.message || "Delete failed.");
    } finally {
      setWorking("");
    }
  }

  function fileButtons(row: Row, compact: boolean) {
    return cfg.files
      .filter((file) => hasFile(row, file.field))
      .map((file) =>
        compact ? (
          <button
            key={file.path}
            className="bo-icon-btn"
            title={`Download ${file.label.toLowerCase()}`}
            disabled={working === `${row.id}-${file.path}`}
            onClick={() => download(row, file)}
          >
            <Download size={14} />
          </button>
        ) : (
          <button
            key={file.path}
            className="bo-btn secondary"
            disabled={working === `${row.id}-${file.path}`}
            onClick={() => download(row, file)}
          >
            <Download size={14} />
            {working === `${row.id}-${file.path}` ? "Downloading..." : `Download ${file.label.toLowerCase()}`}
          </button>
        ),
      );
  }

  return (
    <>
      <div className="bo-heading">
        <div>
          <h1>{cfg.title}</h1>
          <p>{cfg.subtitle}</p>
        </div>
        <button className="bo-btn secondary" onClick={load}>
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="bo-alert">
          <span style={{ flex: 1 }}>{error}</span>
          <button className="bo-icon-btn" onClick={() => setError("")}>
            <X size={13} />
          </button>
        </div>
      )}

      <div className="bo-panel">
        <div className="bo-panel-head">
          <h3>
            All {cfg.title.toLowerCase()} ({total})
          </h3>
          <div className="bo-search">
            <Search size={14} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search this page..."
            />
          </div>
        </div>

        <div className="bo-table-wrap">
          <table className="bo-table">
            <thead>
              <tr>
                {cfg.columns.map((column) => (
                  <th key={column.title}>{column.title}</th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={cfg.columns.length + 1}>
                    <div className="bo-empty">Loading...</div>
                  </td>
                </tr>
              ) : visible.length === 0 ? (
                <tr>
                  <td colSpan={cfg.columns.length + 1}>
                    <div className="bo-empty">{search ? "No results match your search." : cfg.empty}</div>
                  </td>
                </tr>
              ) : (
                visible.map((row) => (
                  <tr key={row.id}>
                    {cfg.columns.map((column, index) => (
                      <td
                        key={column.title}
                        style={{
                          maxWidth: 240,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {column.date ? (
                          fmt("created_at", row.created_at)
                        ) : index === 0 ? (
                          <strong>{pick(row, column.keys)}</strong>
                        ) : (
                          pick(row, column.keys)
                        )}
                      </td>
                    ))}
                    <td>
                      <div className="bo-actions">
                        <button className="bo-icon-btn" title="View details" onClick={() => setSelected(row)}>
                          <Eye size={14} />
                        </button>
                        {fileButtons(row, true)}
                        <button
                          className="bo-icon-btn"
                          title="Delete"
                          disabled={working === `${row.id}-delete`}
                          onClick={() => remove(row)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {total > 0 && (
          <div className="bo-pagination">
            <span className="bo-hint">
              Page {page} of {lastPage} · {total} records
            </span>
            <div className="bo-pagination-buttons">
              <button
                type="button"
                className="bo-btn secondary"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </button>
              <button
                type="button"
                className="bo-btn secondary"
                disabled={page >= lastPage}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="bo-modal-bg"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="bo-modal">
            <div className="bo-modal-head">
              <div>
                <h2>{pick(selected, cfg.columns[0].keys)}</h2>
                <p>Received {fmt("created_at", selected.created_at)}</p>
              </div>
              <button className="bo-icon-btn" onClick={() => setSelected(null)}>
                <X size={15} />
              </button>
            </div>

            <div className="bo-form">
              {Object.entries(selected)
                .filter(([key]) => !HIDDEN_FIELDS.includes(key) && key !== "id")
                .map(([key, value]) => {
                  const long = typeof value === "string" && value.length > 60;
                  return (
                    <div key={key} className={`bo-field ${long ? "full" : ""}`}>
                      <label>{labelFor(key)}</label>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#253b4a",
                          whiteSpace: "pre-wrap",
                          overflowWrap: "anywhere",
                          lineHeight: 1.6,
                        }}
                      >
                        {fmt(key, value)}
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="bo-modal-actions">
              {fileButtons(selected, false)}
              <button className="bo-btn secondary" onClick={() => remove(selected)}>
                <Trash2 size={14} />
                Delete
              </button>
              <button className="bo-btn" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function resolveKind(value: unknown): SubmissionKind | null {
  const text = String(value ?? "").toLowerCase();
  if (text.includes("applic")) return "Applications";
  if (text.includes("contact") || text.includes("message")) return "Contact Messages";
  if (text.includes("partner")) return "Partner Inquiries";
  return null;
}

export default function SubmissionsView(props: Props) {
  const kind = resolveKind(props.kind);

  if (!kind) {
    return (
      <div className="bo-alert">
        Unknown submissions page: {String(props.kind)}. Expected Applications, Contact Messages or Partner Inquiries.
      </div>
    );
  }

  return <SubmissionsInner {...props} kind={kind} />;
}