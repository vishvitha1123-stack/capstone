import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight, BookOpen, HeartHandshake, LifeBuoy, Search, ShieldCheck,
  Phone, ExternalLink, Plus, Pencil, Trash2, LogOut, Menu, X, Sparkles
} from "lucide-react";
import api from "./api";

const categories = [
  { value: "Rights", title: "Women's Rights", description: "Understand protections and legal support.", icon: ShieldCheck },
  { value: "Scheme", title: "Government Schemes", description: "Explore programmes and possible benefits.", icon: BookOpen },
  { value: "Helpline", title: "Helplines", description: "Find contact information for support.", icon: LifeBuoy },
  { value: "Organization", title: "Support Organizations", description: "Discover groups and support networks.", icon: HeartHandshake }
];

function Header({ admin, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/"><span className="brand-mark">H</span><span>HerSpace<small>SUPPORT · SAFETY · STRENGTH</small></span></Link>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/resources" onClick={() => setMenuOpen(false)}>Explore resources</NavLink>
          {admin ? (
            <>
              <NavLink to="/admin" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
              <button className="nav-login" onClick={onLogout}><LogOut size={16} /> Log out</button>
            </>
          ) : <NavLink className="nav-login" to="/admin-login" onClick={() => setMenuOpen(false)}>Admin login <ArrowRight size={15} /></NavLink>}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div><div className="footer-brand">HerSpace</div><p>A starting point to find information, support and trusted resources.</p></div>
        <div className="emergency"><strong>Immediate danger?</strong><a href="tel:112">Call 112</a><span>Verify local helpline availability and official details.</span></div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} HerSpace · Awareness creates strength.</div>
    </footer>
  );
}

function ResourceCard({ resource }) {
  const category = categories.find((item) => item.value === resource.category);
  return (
    <article className={`resource-card cat-${resource.category}`}>
      <div className="resource-meta"><span>{category?.title || resource.category}</span><span className="meta-dot" /></div>
      <h3><Link to={`/resources/${resource._id}`}>{resource.title}</Link></h3>
      <p>{resource.description}</p>
      <div className="card-bottom">
        {resource.contactNumber ? <a className="call-link" href={`tel:${resource.contactNumber}`}><Phone size={15} /> {resource.contactNumber}</a> : <span />}
        <Link className="text-link" to={`/resources/${resource._id}`}>Read more <ArrowRight size={15} /></Link>
      </div>
    </article>
  );
}

function Home({ resources, loading }) {
  const latest = resources.slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={15} /> A SPACE FOR KNOWLEDGE & SUPPORT</div>
          <h1>Your voice.<br /><em>Your rights.</em><br />Your space.</h1>
          <p>Find reliable starting points for women's rights, government schemes, helplines and support organizations — all in one place.</p>
          <div className="hero-actions"><Link className="btn btn-light" to="/resources">Explore resources <ArrowRight size={17} /></Link><a className="hero-emergency" href="tel:112"><span className="emergency-icon"><Phone size={17} /></span><span><small>Emergency assistance</small><strong>Call 112</strong></span></a></div>
          <div className="hero-note"><span className="note-line" /> Information is power. Support should be accessible.</div>
        </div>
        <div className="hero-art" aria-label="Decorative illustration">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="art-circle"><span className="art-letter">H</span><span className="art-spark">✦</span></div>
          <div className="floating-card floating-top"><ShieldCheck size={19} /><span>Know your rights</span></div>
          <div className="floating-card floating-bottom"><HeartHandshake size={19} /><span>You are not alone</span></div>
          <div className="art-caption">A community of<br /><strong>care & courage.</strong></div>
        </div>
      </section>

      <section className="section category-section">
        <div className="section-heading"><div><span className="eyebrow dark">START HERE</span><h2>What do you need today?</h2></div><p>Choose a topic to find information and helpful resources.</p></div>
        <div className="category-grid">
          {categories.map((item, index) => {
            const Icon = item.icon;
            return <Link key={item.value} to={`/resources?category=${item.value}`} className={`category-tile tile-${index}`}><span className="category-icon"><Icon size={23} /></span><span className="category-title">{item.title}</span><span className="category-description">{item.description}</span><span className="tile-arrow"><ArrowRight size={18} /></span></Link>;
          })}
        </div>
      </section>

      <section className="section latest-section">
        <div className="section-heading"><div><span className="eyebrow dark">THE RESOURCE LIBRARY</span><h2>Explore helpful resources</h2></div><Link className="text-link" to="/resources">View all resources <ArrowRight size={16} /></Link></div>
        {loading ? <p className="status">Loading resources...</p> : latest.length ? <div className="resource-grid">{latest.map((resource) => <ResourceCard key={resource._id} resource={resource} />)}</div> : <p className="status">No resources are available yet.</p>}
      </section>
      <section className="quote-band"><span>“</span><p>Knowledge opens doors. Support helps us walk through them.</p><span className="quote-spark">✦</span></section>
    </>
  );
}

function Resources({ resources, loading }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(new URLSearchParams(window.location.search).get("category") || "All");
  const filtered = useMemo(() => resources.filter((r) => {
    const matchesCategory = category === "All" || r.category === category;
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || `${r.title} ${r.description}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  }), [resources, category, search]);

  return (
    <main className="page-shell">
      <div className="page-heading"><span className="eyebrow dark">FIND WHAT YOU NEED</span><h1>Resource library</h1><p>Browse trusted starting points and find information relevant to you.</p></div>
      <div className="search-panel"><div className="search-box"><Search size={19} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search rights, schemes, helplines..." aria-label="Search resources" /></div>
        <div className="filter-row">{["All", ...categories.map((c) => c.value)].map((value) => <button key={value} className={category === value ? "filter-chip active" : "filter-chip"} onClick={() => setCategory(value)}>{value === "All" ? "All resources" : categories.find((c) => c.value === value).title}</button>)}</div>
      </div>
      {loading ? <p className="status">Loading resources...</p> : filtered.length ? <><p className="result-count">{filtered.length} resource{filtered.length === 1 ? "" : "s"} found</p><div className="resource-grid">{filtered.map((resource) => <ResourceCard key={resource._id} resource={resource} />)}</div></> : <div className="empty-state"><Search size={30} /><h3>No matching resources</h3><p>Try a different search word or category.</p><button className="btn btn-dark" onClick={() => { setSearch(""); setCategory("All"); }}>Clear filters</button></div>}
    </main>
  );
}

function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api.get(`/resources/${id}`).then((res) => setResource(res.data)).catch((err) => setError(err.response?.data?.message || "Unable to load this resource."));
  }, [id]);

  if (error) return <main className="page-shell"><div className="empty-state"><h2>{error}</h2><Link className="btn btn-dark" to="/resources">Back to resources</Link></div></main>;
  if (!resource) return <main className="page-shell"><p className="status">Loading resource...</p></main>;
  const category = categories.find((c) => c.value === resource.category);
  return <main className="page-shell detail-shell">
    <Link className="back-link" to="/resources">← Back to resources</Link>
    <article className={`detail-card cat-${resource.category}`}>
      <span className="eyebrow dark">{category?.title || resource.category}</span>
      <h1>{resource.title}</h1><p className="detail-description">{resource.description}</p>
      <div className="detail-actions">
        {resource.contactNumber && <a className="btn btn-dark" href={`tel:${resource.contactNumber}`}><Phone size={17} /> Call {resource.contactNumber}</a>}
        {resource.websiteLink && <a className="btn btn-outline" href={resource.websiteLink} target="_blank" rel="noreferrer">Official website <ExternalLink size={16} /></a>}
      </div>
      <p className="disclaimer">Please confirm current eligibility, contact details and procedures through the relevant official source.</p>
    </article>
  </main>;
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      await onLogin(email, password);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally { setBusy(false); }
  }

  return <main className="page-shell login-shell"><div className="login-card"><div className="login-icon"><ShieldCheck size={25} /></div><span className="eyebrow dark">ADMIN ACCESS</span><h1>Welcome back</h1><p>Sign in to manage the HerSpace resource library.</p>
    <form className="portal-form" onSubmit={submit}><label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required /></label><label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required /></label>
      {error && <div className="form-error">{error}</div>}<button className="btn btn-dark full-width" disabled={busy}>{busy ? "Signing in..." : "Sign in"} <ArrowRight size={17} /></button>
    </form><Link className="back-link centered" to="/">← Back to home</Link>
  </div></main>;
}

function ResourceForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || { title: "", category: "Rights", description: "", contactNumber: "", websiteLink: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await onSave(form); } catch (err) { setError(err.response?.data?.message || "Unable to save resource."); }
    finally { setBusy(false); }
  }

  return <form className="portal-form resource-edit-form" onSubmit={submit}>
    <label>Resource title<input name="title" value={form.title} onChange={update} required maxLength="120" /></label>
    <label>Category<select name="category" value={form.category} onChange={update} required>{categories.map((c) => <option key={c.value} value={c.value}>{c.title}</option>)}</select></label>
    <label>Description<textarea name="description" value={form.description} onChange={update} rows="5" minLength="20" required /></label>
    <label>Contact number (optional)<input name="contactNumber" value={form.contactNumber} onChange={update} /></label>
    <label>Official website (optional)<input name="websiteLink" type="url" value={form.websiteLink} onChange={update} placeholder="https://" /></label>
    {error && <div className="form-error">{error}</div>}
    <div className="form-actions"><button className="btn btn-dark" disabled={busy}>{busy ? "Saving..." : "Save resource"}</button><button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button></div>
  </form>;
}

function Admin({ resources, refresh }) {
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function save(form) {
    if (editing) await api.put(`/resources/${editing._id}`, form);
    else await api.post("/resources", form);
    setEditing(null); setCreating(false); setNotice("Resource saved successfully."); await refresh();
  }
  async function remove(id) {
    if (!window.confirm("Delete this resource? This cannot be undone.")) return;
    setError(""); setNotice("");
    try { await api.delete(`/resources/${id}`); setNotice("Resource deleted."); await refresh(); }
    catch (err) { setError(err.response?.data?.message || "Unable to delete resource."); }
  }

  return <main className="page-shell admin-shell">
    <div className="admin-heading"><div><span className="eyebrow dark">CONTENT MANAGEMENT</span><h1>Admin dashboard</h1><p>Keep the resource library useful and up to date.</p></div><button className="btn btn-dark" onClick={() => { setCreating(true); setEditing(null); }}><Plus size={17} /> Add resource</button></div>
    {notice && <div className="success-message">{notice}</div>}{error && <div className="form-error">{error}</div>}
    {(creating || editing) && <section className="edit-panel"><h2>{editing ? "Edit resource" : "Add a new resource"}</h2><ResourceForm key={editing?._id || "new"} initial={editing} onSave={save} onCancel={() => { setEditing(null); setCreating(false); }} /></section>}
    <div className="admin-stats"><div><span>Total resources</span><strong>{resources.length}</strong></div><div><span>Categories</span><strong>{categories.length}</strong></div><div><span>Admin tools</span><strong>Active</strong></div></div>
    <div className="table-wrap"><table className="admin-table"><thead><tr><th>Resource</th><th>Category</th><th>Contact</th><th>Actions</th></tr></thead><tbody>
      {resources.map((r) => <tr key={r._id}><td><strong>{r.title}</strong><small>{r.description.slice(0, 72)}{r.description.length > 72 ? "…" : ""}</small></td><td>{r.category}</td><td>{r.contactNumber || "—"}</td><td><div className="table-actions"><button onClick={() => { setEditing(r); setCreating(false); }} aria-label={`Edit ${r.title}`}><Pencil size={16} /></button><button className="delete-action" onClick={() => remove(r._id)} aria-label={`Delete ${r.title}`}><Trash2 size={16} /></button></div></td></tr>)}
      {!resources.length && <tr><td colSpan="4">No resources yet. Add your first resource.</td></tr>}
    </tbody></table></div>
  </main>;
}

export default function App() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState(() => {
    try { return JSON.parse(localStorage.getItem("herspace_admin") || "null"); } catch { return null; }
  });
  const navigate = useNavigate();

  async function refresh() {
    setLoading(true);
    try { const response = await api.get("/resources"); setResources(response.data.data || []); }
    catch { setResources([]); }
    finally { setLoading(false); }
  }

  useEffect(() => { refresh(); }, []);

  useEffect(() => {
    if (!localStorage.getItem("herspace_token")) { setAdmin(null); return; }
    api.get("/auth/me").then((res) => { setAdmin(res.data.admin); localStorage.setItem("herspace_admin", JSON.stringify(res.data.admin)); })
      .catch(() => { localStorage.removeItem("herspace_token"); localStorage.removeItem("herspace_admin"); setAdmin(null); });
  }, []);

  async function login(email, password) {
    const response = await api.post("/auth/login", { email, password });
    localStorage.setItem("herspace_token", response.data.token);
    localStorage.setItem("herspace_admin", JSON.stringify(response.data.admin));
    setAdmin(response.data.admin);
  }

  function logout() {
    localStorage.removeItem("herspace_token"); localStorage.removeItem("herspace_admin");
    setAdmin(null); navigate("/");
  }

  return <><Header admin={admin} onLogout={logout} /><Routes>
    <Route path="/" element={<Home resources={resources} loading={loading} />} />
    <Route path="/resources" element={<Resources resources={resources} loading={loading} />} />
    <Route path="/resources/:id" element={<ResourceDetails />} />
    <Route path="/admin-login" element={<Login onLogin={login} />} />
    <Route path="/admin" element={admin ? <Admin resources={resources} refresh={refresh} /> : <Login onLogin={login} />} />
    <Route path="*" element={<main className="page-shell empty-state"><h1>Page not found</h1><Link className="btn btn-dark" to="/">Go home</Link></main>} />
  </Routes><Footer />
  
  <div className="copyright">
  © {new Date().getFullYear()} HerSpace | Created & Designed by Vishvitha K. | All Rights Reserved.
</div>x
  </>;
}
