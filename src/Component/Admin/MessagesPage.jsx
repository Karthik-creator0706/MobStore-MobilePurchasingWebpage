import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiInbox, FiSearch, FiMail, FiPhone, FiCornerUpLeft, FiTrash2, FiEye, FiEyeOff, FiRefreshCw, FiAlertCircle, FiX,
} from "react-icons/fi";

import { request, patchJson, deleteJson } from "../../App/api";
import "./MessagesPage.css";

const STATUSES = [
  { id: "all", label: "All" },
  { id: "new", label: "New" },
  { id: "read", label: "Read" },
  { id: "replied", label: "Replied" },
];

// messages sent before statuses existed count as new
const statusOf = (m) => m.status || "new";

const formatDate = (iso) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const minutes = Math.round((Date.now() - date.getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 60 * 24) return `${Math.round(minutes / 60)} h ago`;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

const replyLink = (m) => {
  const subject = `Re: ${m.topic || "Your message to Mob_Store"}`;
  const quoted = m.message.split("\n").map((line) => `> ${line}`).join("\n");
  const body = `Hi ${(m.name || "there").split(" ")[0]},\n\n\n\n— Mob_Store support\n\nOn ${new Date(m.createdAt).toLocaleString("en-IN")} you wrote:\n${quoted}`;
  return `mailto:${m.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("all");
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await request("/messages?_sort=createdAt&_order=desc");
      setMessages(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  // save the change, then update the list
  const update = async (id, changes) => {
    try {
      const saved = await patchJson(`/messages/${id}`, changes);
      setMessages((list) => list.map((m) => (m.id === id ? saved : m)));
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    try {
      await deleteJson(`/messages/${id}`);
      setMessages((list) => list.filter((m) => m.id !== id));
    } catch (err) {
      setError(err.message);
    }
    setConfirmDelete(null);
  };

  const counts = useMemo(() => {
    const c = { all: messages.length, new: 0, read: 0, replied: 0 };
    messages.forEach((m) => { c[statusOf(m)] = (c[statusOf(m)] || 0) + 1; });
    return c;
  }, [messages]);

  const topics = useMemo(() => [...new Set(messages.map((m) => m.topic).filter(Boolean))].sort(), [messages]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return messages.filter((m) =>
      (status === "all" || statusOf(m) === status) &&
      (topic === "all" || m.topic === topic) &&
      (!q || [m.name, m.email, m.phone, m.message, m.topic].some((v) => v && v.toLowerCase().includes(q)))
    );
  }, [messages, status, topic, query]);

  const filtered = status !== "all" || topic !== "all" || query.trim();

  return (
    <div className="msgPage">
      <div className="msgHead">
        <div>
          <nav className="msgCrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Admin</span> <span>/</span> <span>Messages</span>
          </nav>
          <h1>Customer messages</h1>
          <p>
            {counts.new > 0 ? `${counts.new} new ${counts.new === 1 ? "message" : "messages"} · ` : ""}
            {counts.all} in total, sent from the Contact page. <Link to="/Admin/Orders" className="msgSwitch">Orders →</Link>
          </p>
        </div>
        <button className="msgBtn" onClick={load} disabled={loading}>
          <FiRefreshCw className={loading ? "spin" : ""} /> Refresh
        </button>
      </div>

      <div className="msgToolbar">
        <div className="msgTabs" role="tablist" aria-label="Filter by status">
          {STATUSES.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={status === s.id}
              className={status === s.id ? "active" : ""}
              onClick={() => setStatus(s.id)}
            >
              {s.label} <small>{counts[s.id] || 0}</small>
            </button>
          ))}
        </div>
        <div className="msgFilters">
          <label className="msgSearch">
            <FiSearch aria-hidden="true" />
            <input
              type="search"
              placeholder="Search name, email or message"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search messages"
            />
          </label>
          <select value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Filter by topic">
            <option value="all">All topics</option>
            {topics.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {error && (
        <p className="msgError" role="alert">
          <FiAlertCircle /> {error}
          <button onClick={() => setError("")} aria-label="Dismiss"><FiX /></button>
        </p>
      )}

      {loading && messages.length === 0 ? (
        <div className="msgEmpty"><FiRefreshCw className="spin" /><p>Loading messages…</p></div>
      ) : shown.length === 0 ? (
        <div className="msgEmpty">
          <FiInbox />
          <h2>{filtered ? "No messages match" : "No messages yet"}</h2>
          <p>{filtered ? "Try another status, topic or search." : "Messages sent from the Contact page will appear here."}</p>
          {filtered && (
            <button className="msgBtn" onClick={() => { setStatus("all"); setTopic("all"); setQuery(""); }}>Clear filters</button>
          )}
        </div>
      ) : (
        <ul className="msgList">
          {shown.map((m) => {
            const st = statusOf(m);
            return (
              <li key={m.id} className={`msgItem ${st}`}>
                <div className="msgAvatar" aria-hidden="true">{(m.name || "?").charAt(0).toUpperCase()}</div>
                <div className="msgBody">
                  <div className="msgTop">
                    <strong>{m.name}</strong>
                    <span className={`msgStatus ${st}`}>{st}</span>
                    {m.topic && <span className="msgTopic">{m.topic}</span>}
                    <time dateTime={m.createdAt} title={new Date(m.createdAt).toLocaleString("en-IN")}>
                      {formatDate(m.createdAt)}
                    </time>
                  </div>
                  <p className="msgContact">
                    <a href={`mailto:${m.email}`}><FiMail /> {m.email}</a>
                    {m.phone && <a href={`tel:${m.phone.replace(/[^\d+]/g, "")}`}><FiPhone /> {m.phone}</a>}
                    {m.userId != null && <span>Customer account</span>}
                  </p>
                  <p className="msgText">{m.message}</p>

                  <div className="msgActions">
                    <a
                      className="msgBtn msgBtnPrimary"
                      href={replyLink(m)}
                      onClick={() => st !== "replied" && update(m.id, { status: "replied" })}
                    >
                      <FiCornerUpLeft /> Reply
                    </a>
                    {st === "new" ? (
                      <button className="msgBtn" onClick={() => update(m.id, { status: "read" })}><FiEye /> Mark as read</button>
                    ) : (
                      <button className="msgBtn" onClick={() => update(m.id, { status: "new" })}><FiEyeOff /> Mark as new</button>
                    )}
                    {confirmDelete === m.id ? (
                      <span className="msgConfirm">
                        Delete this message?
                        <button className="msgBtn msgBtnDanger" onClick={() => remove(m.id)}>Delete</button>
                        <button className="msgBtn" onClick={() => setConfirmDelete(null)}>Cancel</button>
                      </span>
                    ) : (
                      <button className="msgBtn msgBtnQuiet" onClick={() => setConfirmDelete(m.id)} aria-label={`Delete message from ${m.name}`}>
                        <FiTrash2 />
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default MessagesPage;
