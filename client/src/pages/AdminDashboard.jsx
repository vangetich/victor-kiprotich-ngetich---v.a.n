import { useEffect, useRef, useState } from 'react';
import { api } from '../services/api';
import ImageUploader from '../components/ImageUploader';

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  category: 'Full-Stack',
  year: String(new Date().getFullYear()),
  role: 'Lead Designer & Full-Stack Developer',
  timeline: '6 Weeks',
  coreOutcome: '',
  summary: '',
  challenge: '',
  uxApproach: '',
  architecture: '',
  impact: '',
  techStack: 'MongoDB, Express, React, Node.js, Tailwind CSS',
  liveUrl: '',
  repoUrl: '',
  featured: false,
  order: 0,
  metrics: [{ label: '', value: '' }],
};

const toSlug = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default function AdminDashboard() {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);
  const [creds, setCreds] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [authErr, setAuthErr] = useState('');
  const [apiHealth, setApiHealth] = useState(null);

  const [tab, setTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [profile, setProfile] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);
  const [heroUploads, setHeroUploads] = useState([]);
  const [galleryUploads, setGalleryUploads] = useState([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [confirmDeleteInquiryId, setConfirmDeleteInquiryId] = useState(null);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const formRef = useRef(null);

  const loadWorkspace = async () => {
    const [p, inq, prof] = await Promise.all([
      api.getProjects(),
      api.getInquiries(),
      api.getProfile(),
    ]);
    setProjects(p);
    setInquiries(inq);
    setProfile(prof);
  };

  useEffect(() => {
    api
      .getHealth()
      .then((health) => setApiHealth(health))
      .catch(() => setApiHealth({ ok: false, database: 'unreachable', cloudinaryConfigured: false }));

    api
      .getSession()
      .then((res) => {
        setSession(res);
        return loadWorkspace();
      })
      .catch(() => setSession(null))
      .finally(() => setChecking(false));
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setProjectForm(EMPTY_PROJECT);
    setHeroUploads([]);
    setGalleryUploads([]);
  };

  const handleStartEdit = (project) => {
    setNotice('');
    setConfirmDeleteId(null);
    setEditingId(project._id);
    setProjectForm({
      title: project.title || '',
      slug: project.slug || '',
      category: project.category || 'Full-Stack',
      year: project.year || String(new Date().getFullYear()),
      role: project.role || '',
      timeline: project.timeline || '',
      coreOutcome: project.coreOutcome || '',
      summary: project.summary || '',
      challenge: project.challenge || '',
      uxApproach: project.uxApproach || '',
      architecture: project.architecture || '',
      impact: project.impact || '',
      techStack: (project.techStack || []).join(', '),
      liveUrl: project.liveUrl || '',
      repoUrl: project.repoUrl || '',
      featured: Boolean(project.featured),
      order: Number(project.order ?? 0),
      metrics: project.metrics?.length
        ? project.metrics.map((m) => ({ label: m.label || '', value: m.value || '' }))
        : [{ label: '', value: '' }],
    });
    setHeroUploads(project.heroImage ? [{ url: project.heroImage }] : []);
    setGalleryUploads((project.galleryImages || []).map((url) => ({ url })));
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthErr('');
    try {
      const res = await api.login(creds);
      setSession(res);
      await loadWorkspace();
    } catch (err) {
      setAuthErr(err.message);
    }
  };

  const handleLogout = async () => {
    await api.logout();
    setSession(null);
  };

  const handleTitleChange = (title) => {
    setProjectForm((prev) => ({
      ...prev,
      title,
      // Only auto-sync slug when creating a new project so existing live URLs don't break accidentally
      slug:
        !editingId && (prev.slug === toSlug(prev.title) || !prev.slug)
          ? toSlug(title)
          : prev.slug,
    }));
  };

  const handleMetricChange = (index, field, val) => {
    setProjectForm((prev) => {
      const next = [...prev.metrics];
      next[index] = { ...next[index], [field]: val };
      return { ...prev, metrics: next };
    });
  };

  const addMetricRow = () => {
    if (projectForm.metrics.length >= 3) return;
    setProjectForm((prev) => ({
      ...prev,
      metrics: [...prev.metrics, { label: '', value: '' }],
    }));
  };

  const removeMetricRow = (index) => {
    setProjectForm((prev) => {
      const next = prev.metrics.filter((_, i) => i !== index);
      return { ...prev, metrics: next.length ? next : [{ label: '', value: '' }] };
    });
  };

  const handleSubmitProject = async (e) => {
    e.preventDefault();
    setNotice('');

    if (!heroUploads[0]?.url) {
      setNotice('Error: Please upload a Hero image before saving.');
      return;
    }

    const payload = {
      title: projectForm.title.trim(),
      slug: toSlug(projectForm.slug),
      category: projectForm.category,
      year: projectForm.year.trim(),
      role: projectForm.role.trim(),
      timeline: projectForm.timeline.trim(),
      coreOutcome: projectForm.coreOutcome.trim(),
      summary: projectForm.summary.trim(),
      challenge: projectForm.challenge.trim(),
      uxApproach: projectForm.uxApproach.trim(),
      architecture: projectForm.architecture.trim(),
      impact: projectForm.impact.trim(),
      liveUrl: projectForm.liveUrl.trim(),
      repoUrl: projectForm.repoUrl.trim(),
      featured: Boolean(projectForm.featured),
      order: Number.isFinite(Number(projectForm.order)) ? Number(projectForm.order) : 0,
      heroImage: heroUploads[0].url,
      galleryImages: galleryUploads.map((img) => img.url),
      techStack: projectForm.techStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      metrics: projectForm.metrics
        .map((m) => ({ label: m.label.trim(), value: m.value.trim() }))
        .filter((m) => m.label && m.value),
    };

    setSaving(true);
    try {
      if (editingId) {
        await api.updateProject(editingId, payload);
        setNotice(`Updated "${payload.title}" in MongoDB.`);
      } else {
        await api.createProject(payload);
        setNotice(`Published "${payload.title}" to MongoDB.`);
      }
      resetForm();
      await loadWorkspace();
    } catch (err) {
      setNotice(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id) => {
    setNotice('');
    try {
      await api.deleteProject(id);
      if (editingId === id) resetForm();
      setConfirmDeleteId(null);
      setProjects((prev) => prev.filter((p) => p._id !== id));
      setNotice('Project deleted.');
    } catch (err) {
      setNotice(`Error: ${err.message}`);
    }
  };

  const handleStatusChange = async (id, status) => {
    setNotice('');
    try {
      const updated = await api.updateInquiryStatus(id, status);
      setInquiries((prev) => prev.map((i) => (i._id === id ? updated : i)));
      setNotice(`Inquiry marked as ${status}.`);
    } catch (err) {
      setNotice(`Error: ${err.message}`);
    }
  };

  const handleDeleteInquiry = async (id) => {
    setNotice('');
    try {
      await api.deleteInquiry(id);
      setConfirmDeleteInquiryId(null);
      setInquiries((prev) => prev.filter((i) => i._id !== id));
      setNotice('Inquiry deleted.');
    } catch (err) {
      setNotice(`Error: ${err.message}`);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setNotice('');
    setSaving(true);
    try {
      const updated = await api.updateProfile({
        availabilityStatus: profile.availabilityStatus,
        tagline: profile.tagline,
        philosophyHeading: profile.philosophyHeading,
        email: profile.email,
        location: profile.location,
      });
      setProfile(updated);
      setNotice('Profile settings saved to MongoDB.');
    } catch (err) {
      setNotice(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setNotice('');

    if (passwordForm.newPassword.length < 10) {
      setNotice('Error: New password must be at least 10 characters.');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setNotice('Error: New passwords do not match.');
      return;
    }

    setSaving(true);
    try {
      await api.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setNotice('Admin password updated successfully.');
    } catch (err) {
      setNotice(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const renderHealthStrip = () => {
    if (!apiHealth) return null;
    const isOnline = apiHealth.ok && apiHealth.database === 'connected';
    return (
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-[11px] ${
          isOnline
            ? 'border-hairline bg-alabaster text-ink-muted'
            : 'border-red-300 bg-red-50/70 text-red-800'
        }`}
      >
        <span>
          API:{' '}
          <strong className={isOnline ? 'text-ink' : 'text-red-800'}>
            {isOnline
              ? 'Connected'
              : apiHealth.database === 'disconnected'
              ? 'Database disconnected'
              : 'Backend offline'}
          </strong>
        </span>
        {isOnline && (
          <span>
            Media:{' '}
            <strong className="text-ink">
              {apiHealth.cloudinaryConfigured ? 'Cloudinary ready' : 'URL mode'}
            </strong>
          </span>
        )}
      </div>
    );
  };

  if (checking) {
    return <div className="p-20 text-center text-xs text-ink-muted">Checking session...</div>;
  }

  if (!session?.authenticated) {
    return (
      <section className="relative z-20 mx-auto max-w-md px-6 py-24">
        <form onSubmit={handleLogin} className="space-y-6 border border-hairline bg-gallery p-8">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-ink-muted">Owner Portal</p>
            <h1 className="mt-1 font-serif text-3xl text-ink">V.A.N Sign In</h1>
          </div>
          {renderHealthStrip()}
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
              Email
            </label>
            <input
              type="email"
              required
              autoComplete="username"
              value={creds.email}
              onChange={(e) => setCreds({ ...creds, email: e.target.value })}
              className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-[11px] text-ink-muted hover:text-ink"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              value={creds.password}
              onChange={(e) => setCreds({ ...creds, password: e.target.value })}
              className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
            />
          </div>
          {authErr && (
            <p role="alert" className="text-xs text-red-700">
              {authErr}
            </p>
          )}
          <button
            type="submit"
            className="w-full bg-ink py-3 text-xs font-medium text-gallery transition-colors hover:bg-ink/90"
          >
            Authenticate
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="relative z-20 mx-auto max-w-6xl px-6 py-16 sm:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-ink-muted">MERN CMS</p>
          <h1 className="font-serif text-3xl text-ink">V.A.N Studio Admin</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {['projects', 'inquiries', 'profile'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTab(t);
                setNotice('');
              }}
              className={`border px-4 py-2 text-xs capitalize ${
                tab === t
                  ? 'border-ink bg-ink text-gallery'
                  : 'border-hairline bg-gallery text-ink'
              }`}
            >
              {t}
              {t === 'inquiries' && inquiries.filter((i) => i.status === 'new').length > 0
                ? ` (${inquiries.filter((i) => i.status === 'new').length})`
                : ''}
            </button>
          ))}
          <button
            type="button"
            onClick={handleLogout}
            className="border border-hairline px-3 py-2 text-xs text-ink-muted hover:text-ink"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="mt-4">{renderHealthStrip()}</div>

      {notice && (
        <p
          role={notice.startsWith('Error:') ? 'alert' : 'status'}
          className={`mt-4 text-xs ${notice.startsWith('Error:') ? 'text-red-700' : 'text-plum'}`}
        >
          {notice}
        </p>
      )}

      {tab === 'projects' && (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Published List */}
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold tracking-widest uppercase text-ink-muted">
                Published ({projects.length})
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-plum underline underline-offset-4"
                >
                  + New Project
                </button>
              )}
            </div>

            {projects.map((p) => {
              const isEditing = editingId === p._id;
              return (
                <div
                  key={p._id}
                  className={`border p-4 transition-colors ${
                    isEditing
                      ? 'border-ink bg-alabaster'
                      : 'border-hairline bg-gallery'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={p.heroImage}
                        alt={p.title}
                        className="h-12 w-12 shrink-0 border border-hairline object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-serif text-lg leading-tight text-ink">
                          {p.title}
                        </p>
                        <p className="truncate text-[11px] text-ink-muted">
                          #{p.order ?? 0} · {p.category} · /{p.slug}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(p)}
                        className="text-xs font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                      >
                        {isEditing ? 'Editing' : 'Edit'}
                      </button>

                      {confirmDeleteId === p._id ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(p._id)}
                            className="bg-red-700 px-2 py-1 text-[11px] text-gallery"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-[11px] text-ink-muted"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(p._id)}
                          className="text-xs text-red-700 hover:underline"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Create / Edit Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmitProject}
            className="space-y-5 border border-hairline bg-gallery p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-ink-muted">
                  {editingId ? 'Editing Existing Case Study' : 'New Case Study'}
                </p>
                <h2 className="font-serif text-2xl text-ink">
                  {editingId ? projectForm.title || 'Update Project' : 'Add New Case Study'}
                </h2>
              </div>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="border border-hairline px-3 py-1.5 text-xs text-ink-muted hover:border-ink hover:text-ink"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                placeholder="Project Title"
                required
                value={projectForm.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
              <input
                placeholder="url-slug"
                required
                value={projectForm.slug}
                onChange={(e) => setProjectForm({ ...projectForm, slug: toSlug(e.target.value) })}
                className="border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
              <select
                value={projectForm.category}
                onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                className="border-b border-hairline bg-transparent py-2 text-sm"
              >
                <option>Full-Stack</option>
                <option>Product UI/UX</option>
                <option>Design Systems</option>
                <option>Bespoke Web</option>
              </select>
              <input
                placeholder="Year (e.g., 2026)"
                required
                value={projectForm.year}
                onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                className="border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
              <input
                placeholder="Role"
                required
                value={projectForm.role}
                onChange={(e) => setProjectForm({ ...projectForm, role: e.target.value })}
                className="border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
              <input
                placeholder="Timeline (e.g., 6 Weeks)"
                required
                value={projectForm.timeline}
                onChange={(e) => setProjectForm({ ...projectForm, timeline: e.target.value })}
                className="border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1 text-xs">
              <label className="flex items-center gap-2 text-ink">
                <input
                  type="checkbox"
                  checked={projectForm.featured}
                  onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                  className="accent-ink"
                />
                Featured on Aperture Stage
              </label>

              <label className="flex items-center gap-2 text-ink-muted">
                Display Order
                <input
                  type="number"
                  min={0}
                  value={projectForm.order}
                  onChange={(e) => setProjectForm({ ...projectForm, order: e.target.value })}
                  className="w-16 border-b border-hairline py-1 text-center text-ink focus:border-ink focus:outline-none"
                />
              </label>
            </div>

            {/* Cloudinary Hero & Staggered Gallery Uploaders */}
            <ImageUploader
              label="Hero Image (Required)"
              hint="Shown on Aperture Stage & Detail Header"
              multiple={false}
              maxFiles={1}
              value={heroUploads}
              onChange={setHeroUploads}
            />

            <ImageUploader
              label="Staggered Gallery (Up to 3)"
              hint={`${galleryUploads.length}/3 uploaded`}
              multiple={true}
              maxFiles={3}
              value={galleryUploads}
              onChange={setGalleryUploads}
            />

            {[
              ['coreOutcome', 'Core Outcome'],
              ['summary', 'Short Summary'],
              ['challenge', 'The Challenge'],
              ['uxApproach', 'Design & UX Approach'],
              ['architecture', 'Technical Architecture'],
              ['impact', 'Measurable Impact'],
            ].map(([field, label]) => (
              <textarea
                key={field}
                rows={2}
                required
                placeholder={label}
                value={projectForm[field]}
                onChange={(e) => setProjectForm({ ...projectForm, [field]: e.target.value })}
                className="w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
            ))}

            {/* Key Metrics (Up to 3) */}
            <div className="space-y-3 border-t border-hairline pt-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-widest uppercase text-ink-muted">
                  Key Metrics (Up to 3)
                </span>
                {projectForm.metrics.length < 3 && (
                  <button
                    type="button"
                    onClick={addMetricRow}
                    className="text-xs text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                  >
                    + Add Metric
                  </button>
                )}
              </div>

              {projectForm.metrics.map((metric, idx) => (
                <div key={idx} className="grid grid-cols-12 items-center gap-3">
                  <input
                    placeholder="Label (e.g., E2E Coverage)"
                    value={metric.label}
                    onChange={(e) => handleMetricChange(idx, 'label', e.target.value)}
                    className="col-span-5 border-b border-hairline py-1.5 text-xs focus:border-ink focus:outline-none"
                  />
                  <input
                    placeholder="Value (e.g., Playwright)"
                    value={metric.value}
                    onChange={(e) => handleMetricChange(idx, 'value', e.target.value)}
                    className="col-span-5 border-b border-hairline py-1.5 text-xs focus:border-ink focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeMetricRow(idx)}
                    className="col-span-2 text-right text-[11px] text-ink-muted hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                placeholder="Live Site URL (optional)"
                value={projectForm.liveUrl}
                onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                className="border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
              <input
                placeholder="GitHub Repo URL (optional)"
                value={projectForm.repoUrl}
                onChange={(e) => setProjectForm({ ...projectForm, repoUrl: e.target.value })}
                className="border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
            </div>

            <input
              placeholder="Tech stack (comma separated)"
              value={projectForm.techStack}
              onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })}
              className="w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
            />

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="border border-ink bg-ink px-6 py-2.5 text-xs font-medium text-gallery transition-colors hover:bg-transparent hover:text-ink disabled:opacity-50"
              >
                {saving
                  ? 'Saving...'
                  : editingId
                  ? 'Save Changes'
                  : 'Publish Project'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="border border-hairline px-5 py-2.5 text-xs text-ink-muted hover:border-ink hover:text-ink"
                >
                  Discard
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {tab === 'inquiries' && (
        <div className="mt-10 space-y-4">
          {inquiries.length === 0 && <p className="text-sm text-ink-muted">No inquiries yet.</p>}
          {inquiries.map((inq) => (
            <div key={inq._id} className="border border-hairline bg-gallery p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-ink">
                    {inq.name} <span className="text-ink-muted">({inq.email})</span>
                  </p>
                  <p className="text-xs text-plum">{inq.scope}</p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={inq.status}
                    onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                    className="border border-hairline px-3 py-1 text-xs"
                  >
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                  </select>
                  {confirmDeleteInquiryId === inq._id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq._id)}
                        className="bg-red-700 px-2 py-1 text-[11px] text-gallery"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteInquiryId(null)}
                        className="text-[11px] text-ink-muted"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteInquiryId(inq._id)}
                      className="text-xs text-red-700 hover:underline"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{inq.message}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'profile' && profile && (
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleUpdateProfile}
            className="space-y-6 border border-hairline bg-gallery p-8 lg:col-span-7"
          >
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-ink-muted">Public Identity</p>
              <h2 className="mt-1 font-serif text-2xl text-ink">Profile &amp; Header Settings</h2>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
                Availability Chip
              </label>
              <input
                value={profile.availabilityStatus || ''}
                onChange={(e) => setProfile({ ...profile, availabilityStatus: e.target.value })}
                className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
                Hero Statement
              </label>
              <input
                value={profile.tagline || ''}
                onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
                Philosophy Heading
              </label>
              <input
                value={profile.philosophyHeading || ''}
                onChange={(e) => setProfile({ ...profile, philosophyHeading: e.target.value })}
                className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
                  Public Contact Email
                </label>
                <input
                  type="email"
                  value={profile.email || ''}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
                  Location / Timezone
                </label>
                <input
                  value={profile.location || ''}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="border border-ink bg-ink px-6 py-2.5 text-xs text-gallery transition-colors hover:bg-transparent hover:text-ink disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Update Profile'}
            </button>
          </form>

          <form
            onSubmit={handleChangePassword}
            className="space-y-6 border border-hairline bg-gallery p-8 lg:col-span-5"
          >
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-ink-muted">Security</p>
              <h2 className="mt-1 font-serif text-2xl text-ink">Change Owner Password</h2>
              <p className="mt-1 text-xs text-ink-muted">Signed in as {session.email}</p>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
                Current Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                }
                className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
                New Password (min 10 chars)
              </label>
              <input
                type="password"
                required
                minLength={10}
                autoComplete="new-password"
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                }
                className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest text-ink-muted">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                minLength={10}
                autoComplete="new-password"
                value={passwordForm.confirmPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
                }
                className="mt-2 w-full border-b border-hairline py-2 text-sm focus:border-ink focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="border border-ink bg-ink px-6 py-2.5 text-xs text-gallery transition-colors hover:bg-transparent hover:text-ink disabled:opacity-50"
            >
              {saving ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
