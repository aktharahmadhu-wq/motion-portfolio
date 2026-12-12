import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Download,
  FolderGit2,
  Lock,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  User,
  X,
} from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATE_SMART_FILTERS,
} from '../data/portfolioData';

async function compressCertificateFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read selected file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxWidth = 1400;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function PortfolioManagerModal({
  isOpen,
  initialTab = 'certificates',
  initialEditCert = null,
  onClose,
  profile,
  setProfile,
  certificates,
  setCertificates,
  projects,
  setProjects,
  experience,
  setExperience,
  onResetDefaults,
  onLockAdmin,
}) {
  const [tab, setTab] = useState(initialTab);
  const [saveNotice, setSaveNotice] = useState('');

  const [editingCertId, setEditingCertId] = useState(null);
  const [certForm, setCertForm] = useState({
    title: '',
    organization: '',
    date: '',
    category: CERTIFICATE_CATEGORIES[1],
    domainTag: CERTIFICATE_SMART_FILTERS[1],
    featured: false,
    credentialId: '',
    credentialUrl: '',
    imageUrl: '',
  });

  const [editingProjId, setEditingProjId] = useState(null);
  const [projForm, setProjForm] = useState({
    title: '',
    category: '',
    description: '',
    technologies: '',
    githubUrl: '',
    demoUrl: '',
  });

  const [expForm, setExpForm] = useState({
    period: '',
    title: '',
    subtitle: '',
    description: '',
    tags: '',
  });

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab || 'certificates');
      if (initialEditCert) {
        setTab('certificates');
        setEditingCertId(initialEditCert.id);
        setCertForm({
          title: initialEditCert.title || '',
          organization: initialEditCert.organization || '',
          date: initialEditCert.date || '',
          category: initialEditCert.category || CERTIFICATE_CATEGORIES[1],
          domainTag: initialEditCert.domainTag || CERTIFICATE_SMART_FILTERS[1],
          featured: Boolean(initialEditCert.featured),
          credentialId: initialEditCert.credentialId || '',
          credentialUrl: initialEditCert.credentialUrl || '',
          imageUrl: initialEditCert.imageUrl || '',
        });
      }
    }
  }, [isOpen, initialTab, initialEditCert]);

  const handleCertImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSaveNotice('');
    try {
      const dataUrl = await compressCertificateFile(file);
      setCertForm((p) => ({ ...p, imageUrl: dataUrl }));
      setSaveNotice('Certificate image loaded. Click Add/Save to publish.');
    } catch (err) {
      setSaveNotice(err.message || 'Could not process certificate image.');
    }
  };

  const handleSaveCert = (e) => {
    e.preventDefault();
    if (!certForm.title.trim()) return;

    const existing = editingCertId
      ? certificates.find((c) => c.id === editingCertId)
      : null;

    const resolvedImage = certForm.imageUrl.trim() || existing?.imageUrl || '';
    if (!resolvedImage) {
      setSaveNotice(
        'Please upload an actual certificate image or provide its image path before saving.'
      );
      return;
    }

    const payload = {
      id: editingCertId || `cert-${Date.now()}`,
      order: existing?.order || certificates.length + 1,
      title: certForm.title.trim(),
      organization: certForm.organization.trim() || 'Issuing Organization',
      date: certForm.date.trim(),
      category: certForm.category || CERTIFICATE_CATEGORIES[1],
      domainTag: certForm.domainTag || CERTIFICATE_SMART_FILTERS[1],
      featured: Boolean(certForm.featured),
      credentialId: certForm.credentialId.trim(),
      credentialUrl: certForm.credentialUrl.trim(),
      imageUrl: resolvedImage,
    };

    if (editingCertId) {
      setCertificates((prev) =>
        prev.map((c) => (c.id === editingCertId ? payload : c))
      );
      setSaveNotice(`Updated "${payload.title}".`);
    } else {
      setCertificates((prev) => [...prev, payload]);
      setSaveNotice(`Added "${payload.title}" to ${payload.category}.`);
    }

    setEditingCertId(null);
    setCertForm({
      title: '',
      organization: '',
      date: '',
      category: CERTIFICATE_CATEGORIES[1],
      domainTag: CERTIFICATE_SMART_FILTERS[1],
      featured: false,
      credentialId: '',
      credentialUrl: '',
      imageUrl: '',
    });
  };

  const handleSaveProject = (e) => {
    e.preventDefault();
    if (!projForm.title.trim()) return;
    const techs = projForm.technologies
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingProjId) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === editingProjId
            ? {
                ...p,
                title: projForm.title.trim(),
                category: projForm.category.trim() || p.category,
                description: projForm.description.trim() || p.description,
                technologies: techs.length > 0 ? techs : p.technologies,
                githubUrl: projForm.githubUrl.trim(),
                demoUrl: projForm.demoUrl.trim(),
              }
            : p
        )
      );
    } else {
      setProjects((prev) => [
        ...prev,
        {
          id: `proj-${Date.now()}`,
          title: projForm.title.trim(),
          category: projForm.category.trim() || 'AI & ML',
          description: projForm.description.trim(),
          technologies: techs.length > 0 ? techs : ['Python'],
          visualType: 'nexora',
          githubUrl: projForm.githubUrl.trim(),
          demoUrl: projForm.demoUrl.trim(),
        },
      ]);
    }

    setEditingProjId(null);
    setProjForm({
      title: '',
      category: '',
      description: '',
      technologies: '',
      githubUrl: '',
      demoUrl: '',
    });
  };

  const handleAddExperience = (e) => {
    e.preventDefault();
    if (!expForm.title.trim()) return;
    setExperience((prev) => [
      ...prev,
      {
        id: `exp-${Date.now()}`,
        period: expForm.period.trim() || 'Milestone',
        title: expForm.title.trim(),
        subtitle: expForm.subtitle.trim() || 'Role',
        description: expForm.description.trim(),
        tags: expForm.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      },
    ]);
    setExpForm({
      period: '',
      title: '',
      subtitle: '',
      description: '',
      tags: '',
    });
  };

  const exportJson = () => {
    const data = { profile, certificates, projects, experience };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Admin Manager"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] flex flex-col luxury-glass-strong rounded-3xl overflow-hidden border-[#D4AF37]/45"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#F5F5F5]">
                  Portfolio Admin Manager
                </h2>
                <p className="text-xs text-[#A6A6A6]">
                  Add or update certificates, projects, timeline entries, and
                  contact links dynamically.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={exportJson}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#101010] px-3 py-1.5 text-xs text-[#E6C76A] hover:border-[#F5D76E] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export JSON</span>
                </button>
                <button
                  type="button"
                  onClick={onLockAdmin}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#101010] px-3 py-1.5 text-xs text-[#A0A0A0] hover:border-amber-400 hover:text-amber-200 cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Lock Admin</span>
                </button>
                <button
                  type="button"
                  onClick={onResetDefaults}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#101010] px-3 py-1.5 text-xs text-[#A6A6A6] hover:border-rose-400 hover:text-rose-200 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close manager"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="px-6 pt-4 flex flex-wrap gap-2 border-b border-[#D4AF37]/20 pb-3">
              {[
                {
                  id: 'certificates',
                  label: `Certificates (${certificates.length})`,
                  icon: Award,
                },
                { id: 'projects', label: 'Projects & URLs', icon: FolderGit2 },
                { id: 'experience', label: 'Experience', icon: Plus },
                { id: 'profile', label: 'Contact & Social', icon: User },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      tab === t.id
                        ? 'bg-gradient-to-r from-[#C59B27] to-[#F5D76E] text-[#050505]'
                        : 'bg-[#101010] text-[#A6A6A6] hover:text-white border border-[#D4AF37]/20'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {tab === 'certificates' && (
                <div className="grid md:grid-cols-12 gap-6">
                  <form
                    onSubmit={handleSaveCert}
                    className="md:col-span-5 space-y-3 rounded-2xl border border-[#D4AF37]/25 bg-[#101010]/80 p-4"
                  >
                    <h3 className="text-sm font-semibold text-[#F5D76E]">
                      {editingCertId ? 'Edit Certificate' : 'Add Certificate'}
                    </h3>
                    <input
                      type="text"
                      required
                      placeholder="Certificate Title *"
                      value={certForm.title}
                      onChange={(e) =>
                        setCertForm((p) => ({ ...p, title: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Issuing Organization"
                      value={certForm.organization}
                      onChange={(e) =>
                        setCertForm((p) => ({
                          ...p,
                          organization: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <select
                      value={certForm.category}
                      onChange={(e) =>
                        setCertForm((p) => ({ ...p, category: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    >
                      {CERTIFICATE_CATEGORIES.filter((c) => c !== 'All').map(
                        (cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        )
                      )}
                    </select>
                    <div className="grid grid-cols-2 gap-2 items-center">
                      <select
                        value={certForm.domainTag}
                        onChange={(e) =>
                          setCertForm((p) => ({
                            ...p,
                            domainTag: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                      >
                        {CERTIFICATE_SMART_FILTERS.filter(
                          (f) => f !== 'All'
                        ).map((tag) => (
                          <option key={tag} value={tag}>
                            {tag}
                          </option>
                        ))}
                      </select>
                      <label className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-[#E6C76A] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={certForm.featured}
                          onChange={(e) =>
                            setCertForm((p) => ({
                              ...p,
                              featured: e.target.checked,
                            }))
                          }
                          className="accent-[#D4AF37]"
                        />
                        <span>Featured</span>
                      </label>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Completion Date"
                        value={certForm.date}
                        onChange={(e) =>
                          setCertForm((p) => ({ ...p, date: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Credential ID"
                        value={certForm.credentialId}
                        onChange={(e) =>
                          setCertForm((p) => ({
                            ...p,
                            credentialId: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                      />
                    </div>
                    <input
                      type="url"
                      placeholder="Verification URL (optional)"
                      value={certForm.credentialUrl}
                      onChange={(e) =>
                        setCertForm((p) => ({
                          ...p,
                          credentialUrl: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Image Path or URL"
                      value={certForm.imageUrl}
                      onChange={(e) =>
                        setCertForm((p) => ({ ...p, imageUrl: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <label className="flex items-center justify-center gap-2 w-full rounded-xl border border-dashed border-[#D4AF37]/45 bg-[#050505] px-3 py-2.5 text-xs font-medium text-[#E6C76A] hover:border-[#F5D76E] cursor-pointer">
                      <Upload className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>Upload Certificate Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCertImageUpload}
                        className="hidden"
                      />
                    </label>
                    {certForm.imageUrl && (
                      <div className="rounded-xl border border-[#D4AF37]/25 bg-white p-1.5 flex items-center justify-center">
                        <img
                          src={certForm.imageUrl}
                          alt="Certificate preview"
                          className="max-h-24 w-auto object-contain"
                        />
                      </div>
                    )}
                    {saveNotice && (
                      <p className="inline-flex items-start gap-1.5 text-[11px] text-[#F5D76E]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#D4AF37]" />
                        <span>{saveNotice}</span>
                      </p>
                    )}
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="flex-1 rounded-full bg-gradient-to-r from-[#C59B27] to-[#F5D76E] py-2 text-xs font-bold text-[#050505] cursor-pointer"
                      >
                        {editingCertId ? 'Save Changes' : 'Add Certificate'}
                      </button>
                      {editingCertId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCertId(null);
                            setCertForm({
                              title: '',
                              organization: '',
                              date: '',
                              category: CERTIFICATE_CATEGORIES[1],
                              domainTag: CERTIFICATE_SMART_FILTERS[1],
                              featured: false,
                              credentialId: '',
                              credentialUrl: '',
                              imageUrl: '',
                            });
                          }}
                          className="rounded-full border border-[#D4AF37]/25 px-3 py-2 text-xs text-[#A6A6A6] cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="md:col-span-7 space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                    {certificates.map((cert) => (
                      <div
                        key={cert.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/20 bg-[#101010]/80 px-4 py-2.5"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {cert.imageUrl && (
                            <img
                              src={cert.imageUrl}
                              alt={cert.title}
                              className="h-10 w-14 rounded object-contain bg-white shrink-0 border border-[#D4AF37]/25"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-[#F5F5F5] truncate">
                              {cert.title}
                            </p>
                            <p className="text-[11px] text-[#E6C76A] truncate">
                              {cert.organization} • {cert.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingCertId(cert.id);
                              setCertForm({
                                title: cert.title || '',
                                organization: cert.organization || '',
                                date: cert.date || '',
                                category:
                                  cert.category || CERTIFICATE_CATEGORIES[1],
                                domainTag:
                                  cert.domainTag ||
                                  CERTIFICATE_SMART_FILTERS[1],
                                featured: Boolean(cert.featured),
                                credentialId: cert.credentialId || '',
                                credentialUrl: cert.credentialUrl || '',
                                imageUrl: cert.imageUrl || '',
                              });
                            }}
                            className="rounded-lg border border-[#D4AF37]/30 px-2.5 py-1 text-xs text-[#F5D76E] hover:bg-[#D4AF37]/15 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${cert.title}`}
                            onClick={() =>
                              setCertificates((prev) =>
                                prev.filter((c) => c.id !== cert.id)
                              )
                            }
                            className="rounded-lg border border-white/15 p-1.5 text-[#A6A6A6] hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'projects' && (
                <div className="grid md:grid-cols-12 gap-6">
                  <form
                    onSubmit={handleSaveProject}
                    className="md:col-span-5 space-y-3 rounded-2xl border border-[#D4AF37]/25 bg-[#101010]/80 p-4"
                  >
                    <h3 className="text-sm font-semibold text-[#F5D76E]">
                      {editingProjId ? 'Edit Project' : 'Add Project'}
                    </h3>
                    <input
                      type="text"
                      required
                      placeholder="Project Title *"
                      value={projForm.title}
                      onChange={(e) =>
                        setProjForm((p) => ({ ...p, title: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Category (Electronics & Embedded Systems / VLSI & Digital Design / AI & Machine Learning / Data Science & Analytics)"
                      value={projForm.category}
                      onChange={(e) =>
                        setProjForm((p) => ({ ...p, category: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <input
                      type="url"
                      placeholder="GitHub Repo URL"
                      value={projForm.githubUrl}
                      onChange={(e) =>
                        setProjForm((p) => ({ ...p, githubUrl: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <input
                      type="url"
                      placeholder="Live Demo URL (optional)"
                      value={projForm.demoUrl}
                      onChange={(e) =>
                        setProjForm((p) => ({ ...p, demoUrl: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Technologies (comma-separated)"
                      value={projForm.technologies}
                      onChange={(e) =>
                        setProjForm((p) => ({
                          ...p,
                          technologies: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      placeholder="Description"
                      value={projForm.description}
                      onChange={(e) =>
                        setProjForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-full bg-gradient-to-r from-[#C59B27] to-[#F5D76E] py-2 text-xs font-bold text-[#050505] cursor-pointer"
                    >
                      {editingProjId ? 'Update Project' : 'Add Project'}
                    </button>
                  </form>

                  <div className="md:col-span-7 space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                    {projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/20 bg-[#101010]/80 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#F5F5F5] truncate">
                            {proj.title}
                          </p>
                          <p className="text-xs text-[#A6A6A6] truncate">
                            {proj.category}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProjId(proj.id);
                            setProjForm({
                              title: proj.title || '',
                              category: proj.category || '',
                              description: proj.description || '',
                              technologies: (proj.technologies || []).join(', '),
                              githubUrl: proj.githubUrl || '',
                              demoUrl: proj.demoUrl || '',
                            });
                          }}
                          className="rounded-lg border border-[#D4AF37]/30 px-3 py-1 text-xs text-[#F5D76E] hover:bg-[#D4AF37]/15 cursor-pointer shrink-0"
                        >
                          Edit
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'experience' && (
                <div className="grid md:grid-cols-12 gap-6">
                  <form
                    onSubmit={handleAddExperience}
                    className="md:col-span-5 space-y-3 rounded-2xl border border-[#D4AF37]/25 bg-[#101010]/80 p-4"
                  >
                    <h3 className="text-sm font-semibold text-[#F5D76E]">
                      Add Timeline Role
                    </h3>
                    <input
                      type="text"
                      placeholder="Period (e.g. Ongoing / 2026)"
                      value={expForm.period}
                      onChange={(e) =>
                        setExpForm((p) => ({ ...p, period: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Title *"
                      value={expForm.title}
                      onChange={(e) =>
                        setExpForm((p) => ({ ...p, title: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Organization"
                      value={expForm.subtitle}
                      onChange={(e) =>
                        setExpForm((p) => ({ ...p, subtitle: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      placeholder="Description"
                      value={expForm.description}
                      onChange={(e) =>
                        setExpForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none resize-none"
                    />
                    <input
                      type="text"
                      placeholder="Tags (comma-separated)"
                      value={expForm.tags}
                      onChange={(e) =>
                        setExpForm((p) => ({ ...p, tags: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-full bg-gradient-to-r from-[#C59B27] to-[#F5D76E] py-2 text-xs font-bold text-[#050505] cursor-pointer"
                    >
                      Add Milestone
                    </button>
                  </form>

                  <div className="md:col-span-7 space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {experience.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/20 bg-[#101010]/80 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#F5F5F5] truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#E6C76A] truncate">
                            {item.period} • {item.subtitle}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setExperience((prev) =>
                              prev.filter((e) => e.id !== item.id)
                            )
                          }
                          className="rounded-lg border border-white/15 p-1.5 text-[#A6A6A6] hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'profile' && (
                <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
                  <div>
                    <label className="block text-xs text-[#E6C76A] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, email: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#E6C76A] mb-1.5">
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={profile.linkedin}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, linkedin: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#E6C76A] mb-1.5">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={profile.github}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, github: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#E6C76A] mb-1.5">
                      WhatsApp Contact URL (optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://wa.me/91..."
                      value={profile.whatsappUrl || ''}
                      onChange={(e) =>
                        setProfile((p) => ({
                          ...p,
                          whatsappUrl: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#F5D76E] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
