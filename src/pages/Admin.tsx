import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  UploadCloud, 
  FolderGit, 
  BarChart3, 
  Settings, 
  LogOut, 
  Search, 
  Plus, 
  Trash2, 
  Edit3, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Tag, 
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  X,
  Bell,
  ChevronRight,
  Grid,
  Sliders,
  Eye,
  Database,
  Menu,
  ChevronDown,
  Activity,
  Copy,
  Layers,
  Cpu,
  Globe,
  HardDrive,
  HelpCircle,
  Compass,
  Briefcase,
  FileText,
  Send,
  Info,
  Clock,
  MoreVertical
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { collection, getDocs, addDoc, deleteDoc, updateDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  mediaType: 'image' | 'video';
  coverImage: string;
  cloudinaryUrl: string;
  featured: boolean;
  client: string;
  createdAt: any;
  resolution?: string;
  size?: string;
  timeAgo?: string;
}

const CATEGORIES = [
  'Strategic Branding',
  'Content Creation',
  'Social Media Strategy',
  'Full Digital Retainer'
];

const INITIAL_MOCK_PROJECTS: Project[] = [
  {
    id: 'mock-1',
    title: 'Vortex Campaign',
    description: 'SOCIAL MEDIA STRATEGY',
    category: 'Social Media Strategy',
    mediaType: 'image',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    cloudinaryUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    featured: true,
    client: 'Zenith Global Group',
    createdAt: new Date().toISOString(),
    resolution: '1920 × 1080',
    size: '2.4 MB',
    timeAgo: '2 days ago'
  },
  {
    id: 'mock-2',
    title: 'Nexus Branding',
    description: 'STRATEGIC BRANDING',
    category: 'Strategic Branding',
    mediaType: 'image',
    coverImage: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop',
    cloudinaryUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop',
    featured: true,
    client: 'Creative Core Partner',
    createdAt: new Date().toISOString(),
    resolution: '1920 × 1080',
    size: '1.8 MB',
    timeAgo: '3 days ago'
  }
];

// Operational Recharts Data Sets
const uploadTrendData = [
  { name: 'Jan', uploads: 4, views: 1500 },
  { name: 'Feb', uploads: 6, views: 2300 },
  { name: 'Mar', uploads: 8, views: 3200 },
  { name: 'Apr', uploads: 5, views: 2800 },
  { name: 'May', uploads: 12, views: 4800 },
  { name: 'Jun', uploads: 15, views: 6200 },
];

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'upload' | 'projects' | 'categories' | 'media-library' | 'analytics' | 'settings'>('analytics');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [projectLayout, setProjectLayout] = useState<'grid' | 'table'>('table');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  
  // Form states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [tags, setTags] = useState('');
  const [client, setClient] = useState('');
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(true);
  
  // Files states
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  
  const [coverImage, setCoverImage] = useState('');
  const [cloudinaryUrl, setCloudinaryUrl] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'saving' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [clipboardStatus, setClipboardStatus] = useState<string | null>(null);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const thumbnailInputRef = useRef<HTMLInputElement>(null);
  const mediaInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    fetchProjects();
  }, []);

  useEffect(() => {
    if (!thumbnailFile) {
      setThumbnailPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(thumbnailFile);
    setThumbnailPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [thumbnailFile]);

  useEffect(() => {
    if (!mediaFile) {
      setMediaPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(mediaFile);
    setMediaPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [mediaFile]);

  const fetchProjects = async () => {
    setLoadingProjects(true);
    try {
      const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const items = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || '',
          description: data.description || '',
          category: data.category || '',
          mediaType: data.mediaType || 'image',
          coverImage: data.coverImage || data.thumbnailUrl || data.mediaUrl || '',
          cloudinaryUrl: data.cloudinaryUrl || data.mediaUrl || data.coverImage || '',
          featured: typeof data.featured === 'boolean' ? data.featured : false,
          client: data.client || 'CreativeCore Partnership',
          createdAt: data.createdAt || new Date().toISOString(),
          resolution: data.resolution || '1920 × 1080',
          size: data.size || '2.0 MB',
          timeAgo: 'Just now'
        };
      }) as Project[];
      
      if (items.length === 0) {
        setProjects(INITIAL_MOCK_PROJECTS);
      } else {
        setProjects(items);
      }
    } catch (err) {
      console.error('Error fetching CMS projects, seeding mock data fallback:', err);
      setProjects(INITIAL_MOCK_PROJECTS);
    } finally {
      setLoadingProjects(false);
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory(CATEGORIES[0]);
    setMediaType('image');
    setTags('');
    setClient('');
    setFeatured(false);
    setPublished(true);
    setThumbnailFile(null);
    setMediaFile(null);
    setCoverImage('');
    setCloudinaryUrl('');
    setEditingId(null);
    setUploadStatus('idle');
  };

  const uploadToCloudinary = async (file: File, type: 'image' | 'video'): Promise<string> => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dzycn6zrc';
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'creativecore_upload';
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    
    const url = `https://api.cloudinary.com/v1_1/${cloudName}/${type}/upload`;
    const res = await fetch(url, {
      method: 'POST',
      body: formData,
    });
    
    if (!res.ok) {
      const errResponse = await res.json();
      throw new Error(errResponse.error?.message || 'Failed to stream media to Cloudinary');
    }
    
    const data = await res.json();
    return data.secure_url;
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !client) {
      setErrorMessage('Please fill out Title, Description, and Client Name.');
      setUploadStatus('error');
      return;
    }

    if (!editingId && !thumbnailFile) {
      setErrorMessage('A project Cover image is required to publish.');
      setUploadStatus('error');
      return;
    }

    setUploadStatus('uploading');
    setErrorMessage('');
    setUploadProgress(15);

    try {
      let finalCoverUrl = coverImage;
      let finalCloudinaryUrl = cloudinaryUrl;

      if (thumbnailFile) {
        setUploadProgress(40);
        finalCoverUrl = await uploadToCloudinary(thumbnailFile, 'image');
      }

      if (mediaFile) {
        setUploadProgress(75);
        finalCloudinaryUrl = await uploadToCloudinary(mediaFile, mediaType);
      } else if (!editingId) {
        finalCloudinaryUrl = finalCoverUrl;
      }

      setUploadProgress(90);
      setUploadStatus('saving');

      const tagsArray = tags ? tags.split(',').map(t => t.trim()).filter(t => t.length > 0) : [];

      const projectData = {
        title,
        description,
        category,
        mediaType,
        coverImage: finalCoverUrl,
        cloudinaryUrl: finalCloudinaryUrl,
        thumbnailUrl: finalCoverUrl,
        mediaUrl: finalCloudinaryUrl,
        featured,
        published,
        tags: tagsArray,
        client,
        createdAt: new Date().toISOString()
      };

      if (editingId) {
        const projectRef = doc(db, 'projects', editingId);
        await updateDoc(projectRef, projectData);
        setSuccessMessage('Project updated successfully!');
      } else {
        await addDoc(collection(db, 'projects'), projectData);
        setSuccessMessage('New project synced and published!');
      }

      setUploadProgress(100);
      setUploadStatus('success');
      
      await fetchProjects();
      
      setTimeout(() => {
        resetForm();
        setActiveTab('dashboard');
      }, 1500);

    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'An error occurred during Cloudinary/Firestore calls.');
      setUploadStatus('error');
    }
  };

  const handleEditClick = (project: Project) => {
    setEditingId(project.id);
    setTitle(project.title);
    setDescription(project.description);
    setCategory(project.category);
    setMediaType(project.mediaType);
    setFeatured(project.featured);
    setCoverImage(project.coverImage);
    setCloudinaryUrl(project.cloudinaryUrl);
    setClient(project.client);
    setActiveTab('upload');
  };

  const handleDeleteClick = async (projectId: string) => {
    if (!confirm('Delete this project instantly? This will update the live site.')) return;
    try {
      await deleteDoc(doc(db, 'projects', projectId));
      setProjects(prev => prev.filter(p => p.id !== projectId));
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const copyToClipboard = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setClipboardStatus(id);
    setTimeout(() => setClipboardStatus(null), 2000);
  };

  const totalProjects = projects.length;
  const totalImages = projects.filter(p => p.mediaType === 'image').length;
  const totalVideos = projects.filter(p => p.mediaType === 'video').length;
  const categoryCounts = new Set(projects.map(p => p.category)).size;

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.client.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategoryFilter === 'all' || p.category === activeCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getProjectRelativeTime = (idx: number) => {
    if (idx === 0) return '2m ago';
    if (idx === 1) return '3m ago';
    return '5d ago';
  };

  return (
    <main className="min-h-screen bg-[#08080A] text-[#E4E4E7] flex font-sans antialiased overflow-x-hidden relative selection:bg-[#8B5CF6]/30 selection:text-white w-full">
      
      {/* 1. SLIM SIDEBAR (w-60 Desktop Navigation) */}
      <aside className="hidden lg:flex w-60 flex-col bg-[#09090B] border-r border-white/[0.06] shrink-0 sticky top-0 h-screen p-5 justify-between z-30">
        <div className="flex flex-col gap-6">
          
          {/* Dashboard Identity Banner */}
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#6d28d9] to-[#8b5cf6] flex items-center justify-center shadow-lg shadow-[#8b5cf6]/20">
              <span className="text-white font-black text-lg tracking-tighter">C</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-white tracking-wide font-sans leading-none">CreativeCore</span>
              <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-[0.15em] mt-1 font-sans">Digital Studio</span>
            </div>
          </div>

          {/* Navigation Group 1: General Core Overview */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest pl-3 block text-left">Overview</span>
            <nav className="flex flex-col gap-1">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'analytics', label: 'Analytics Panel', icon: BarChart3 },
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all duration-205 cursor-pointer text-left relative",
                    activeTab === tab.id 
                      ? "bg-[#181622] text-white border border-[#8b5cf6]/20 shadow-md shadow-[#8b5cf6]/5" 
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.02]"
                  )}
                >
                  <tab.icon size={14} className={activeTab === tab.id ? 'text-[#8B5CF6]' : 'text-zinc-500'} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Navigation Group 2: Management System */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest pl-3 block text-left">Management</span>
            <nav className="flex flex-col gap-1">
              {[
                { id: 'upload', label: editingId ? 'Edit Project' : 'Upload Studio', icon: UploadCloud },
                { id: 'projects', label: 'Projects Matrix', icon: FolderGit },
                { id: 'categories', label: 'Division Index', icon: Tag },
                { id: 'media-library', label: 'Media Vault', icon: ImageIcon },
                { id: 'settings', label: 'CMS Settings', icon: Settings },
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all duration-205 cursor-pointer text-left relative",
                    activeTab === tab.id 
                      ? "bg-[#181622] text-white border border-[#8b5cf6]/20 shadow-md shadow-[#8b5cf6]/5" 
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.02]"
                  )}
                >
                  <tab.icon size={14} className={activeTab === tab.id ? 'text-[#8B5CF6]' : 'text-zinc-500'} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

        </div>

        {/* Simplified User Bottom Panel */}
        <div className="flex flex-col gap-2 border-t border-white/[0.06] pt-4">
          <div className="flex items-center justify-between px-2 py-1">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#1e1b4b] border border-[#8b5cf6]/20 flex items-center justify-center font-bold text-[#a78bfa] text-xs">
                AD
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-white leading-none">Administrator</span>
                <span className="text-[10px] text-zinc-500 font-semibold mt-1 leading-none">Super Admin</span>
              </div>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 animate-pulse" />
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-zinc-400 hover:text-white hover:bg-white/[0.02] transition-colors mt-2"
          >
            <LogOut size={14} className="text-zinc-500" />
            <span>Exit Studio</span>
          </Link>
        </div>
      </aside>

      {/* MOBILE COLLAPSIBLE MENU DRAWER (Triggers via Sidebar button or floating bottom panel) */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 lg:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="w-60 h-full bg-[#09090B] border-r border-white/[0.06] p-4 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-3 px-2 py-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#6d28d9] to-[#8b5cf6] flex items-center justify-center">
                    <span className="text-white font-black text-sm">C</span>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-white leading-none">CreativeCore</span>
                    <span className="text-[8px] text-zinc-555 font-bold uppercase tracking-widest mt-1">Digital Studio</span>
                  </div>
                </div>

                <nav className="flex flex-col gap-1">
                  {[
                    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                    { id: 'analytics', label: 'Analytics Panel', icon: BarChart3 },
                    { id: 'upload', label: editingId ? 'Edit Project' : 'Upload Studio', icon: UploadCloud },
                    { id: 'projects', label: 'Projects Matrix', icon: FolderGit },
                    { id: 'categories', label: 'Division Index', icon: Tag },
                    { id: 'media-library', label: 'Media Vault', icon: ImageIcon },
                    { id: 'settings', label: 'CMS Settings', icon: Settings },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => { setActiveTab(tab.id as any); setSidebarOpen(false); }}
                      className={cn(
                        "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all text-left w-full",
                        activeTab === tab.id 
                          ? "bg-[#181622] text-white border border-[#8b5cf6]/20" 
                          : "text-zinc-400 hover:text-white"
                      )}
                    >
                      <tab.icon size={14} className={activeTab === tab.id ? 'text-[#8B5CF6]' : 'text-zinc-500'} />
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>

              <div className="border-t border-white/[0.06] pt-4 space-y-3">
                <div className="flex items-center justify-between px-2 py-1">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#1e1b4b] flex items-center justify-center font-bold text-[#a78bfa] text-xs">AD</div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-bold text-white leading-none">Administrator</span>
                      <span className="text-[10px] text-zinc-500 font-semibold mt-1 leading-none">Super Admin</span>
                    </div>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 animate-pulse" />
                </div>
                <button type="button" onClick={() => setSidebarOpen(false)} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-zinc-400 hover:text-white text-left text-left w-full">
                  <X size={14} className="mr-2" /> Close Menu
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING MOBILE NAVIGATION BOTTOM BAR (Stripe/Linear Mobile native experience) */}
      <nav className="fixed bottom-4 left-4 right-4 h-12 rounded-full border border-white/[0.08] bg-[#12131A]/90 backdrop-blur-md z-40 shadow-2xl flex lg:hidden items-center justify-around px-4">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'upload', label: 'Upload', icon: UploadCloud },
          { id: 'projects', label: 'Matrix', icon: FolderGit },
        ].map(item => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id as any)}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 cursor-pointer text-center py-1 px-3.5 rounded-full transition-all",
              activeTab === item.id 
                ? "text-[#8B5CF6] bg-white/[0.03]" 
                : "text-zinc-400 hover:text-white"
            )}
          >
            <item.icon size={15} />
            <span className="text-[7px] font-bold uppercase tracking-widest leading-none">{item.label}</span>
          </button>
        ))}
        {/* Toggle drawer trigger */}
        <button 
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 cursor-pointer text-center text-zinc-400 hover:text-white py-1 px-3.5"
        >
          <Menu size={15} />
          <span className="text-[7px] font-bold uppercase tracking-widest leading-none">Menu</span>
        </button>
      </nav>

      {/* RIGHT SIDE WORKSPACE CONTAINER */}
      <div className="flex-grow flex flex-col min-w-0 z-10 w-full">
        
        {/* 2. TOPBAR */}
        <header className="bg-transparent px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 z-20">
          <div className="flex flex-col text-left">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              {activeTab === 'dashboard' && 'Dashboard'}
              {activeTab === 'analytics' && 'Analytics Panel'}
              {activeTab === 'upload' && (editingId ? 'Edit Project Settings' : 'Upload Studio')}
              {activeTab === 'projects' && 'Projects Matrix'}
              {activeTab === 'categories' && 'Division Index'}
              {activeTab === 'media-library' && 'Media Vault'}
              {activeTab === 'settings' && 'CMS Settings'}
            </h1>
            <p className="text-zinc-500 text-xs mt-1 font-medium font-sans">
              {activeTab === 'dashboard' && "Welcome back, Administrator! Here's what's happening with your studio."}
              {activeTab === 'analytics' && "Advanced metrics illustrating traffic and upload performance growth."}
              {activeTab === 'upload' && "Stream media directly to global Cloudinary secure endpoints and save configurations."}
              {activeTab === 'projects' && "Browse, edit and manage portfolio visual database nodes."}
              {activeTab === 'categories' && "Inspect service divisions and database item distribution percentages."}
              {activeTab === 'media-library' && "Masonry matrix of all synchronized Cloudinary CDN media assets."}
              {activeTab === 'settings' && "Manage workspace configurations and system variables."}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="flex items-center gap-2 w-full sm:w-72 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={13} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, assets..."
                className="w-full h-9.5 bg-[#12131A] border border-white/[0.08] focus:border-[#8b5cf6]/40 focus:ring-1 focus:ring-[#8b5cf6]/10 rounded-lg pl-9 pr-14 text-xs text-white placeholder:text-zinc-500 focus:outline-none transition-all"
              />
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-white/[0.08] bg-[#16171f] text-[9px] font-bold text-zinc-500 tracking-wider">
                <span className="text-[10px]">⌘</span>
                <span>K</span>
              </div>
            </div>

            {/* Bell Notifications */}
            <button type="button" className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] text-zinc-400 hover:text-white transition-colors relative cursor-pointer shrink-0">
              <Bell size={14} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#8B5CF6] rounded-full" />
            </button>

            {/* Help Icon */}
            <button type="button" className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0">
              <HelpCircle size={14} />
            </button>

            {/* Profile Avatar */}
            <div className="w-8.5 h-8.5 rounded-full bg-[#1b152d] border border-white/[0.08] flex items-center justify-center font-bold text-white text-[11px] cursor-pointer hover:border-white/[0.15] transition-colors ml-1 shrink-0">
              AD
            </div>
          </div>
        </header>

        {/* 3. WORKSPACE CONTAINER */}
        <div className="flex-grow p-3 md:p-4 lg:p-8 overflow-y-auto max-w-[1280px] w-full mx-auto space-y-5 md:space-y-6 lg:space-y-8 pb-20 sm:pb-8">
          
          <AnimatePresence mode="wait">
                       {/* TAB 1: EXECUTIVE DASHBOARD */}
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                {/* 6 Grid Stat Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {[
                    { label: 'Total Projects', value: totalProjects, change: '+12% this week', icon: FolderGit, color: 'text-[#8b5cf6]', bg: 'bg-[#8b5cf6]/10' },
                    { label: 'Static Images', value: totalImages, change: '+8% this month', icon: ImageIcon, color: 'text-[#ec4899]', bg: 'bg-[#ec4899]/10' },
                    { label: 'Video Reels', value: totalVideos, change: '+24% this week', icon: VideoIcon, color: 'text-[#06b6d4]', bg: 'bg-[#06b6d4]/10' },
                    { label: 'Active Divisions', value: categoryCounts, change: 'Allocated nodes', icon: Tag, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                    { label: 'Visitor Views', value: '24.8K', change: '+35% growth', icon: Eye, color: 'text-amber-400', bg: 'bg-amber-500/10' },
                    { label: 'Storage Sync', value: '99.8%', change: 'Optimal latency', icon: Database, color: 'text-purple-400', bg: 'bg-purple-500/10' },
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-[#0d0e15] border border-white/[0.04] flex flex-col justify-between h-32 group hover:border-[#8b5cf6]/30 hover:shadow-lg hover:shadow-[#8b5cf6]/5 transition-all duration-300 relative overflow-hidden"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-left">{stat.label}</span>
                        <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center border border-white/[0.04] shrink-0", stat.bg)}>
                          <stat.icon size={13} className={stat.color} />
                        </div>
                      </div>
                      <div className="text-left mt-auto">
                        <span className="text-2xl font-bold text-white tracking-tight leading-none block">{stat.value}</span>
                        <span className="text-[10px] font-bold text-emerald-400 block mt-1.5">{stat.change}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* MIDDLE ROW */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  
                  {/* Left Column: Active Media Synced */}
                  <div className="lg:col-span-2 p-6 rounded-xl bg-[#0d0e15] border border-white/[0.04] shadow-xl shadow-black/25 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-white/[0.06] pb-3">
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider text-left">Active Media Synced</h3>
                        <button type="button" onClick={() => setActiveTab('projects')} className="text-xs font-bold text-[#8b5cf6] hover:text-[#7c3aed] uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer">
                          <span>View Matrix</span>
                          <ChevronRight size={12} />
                        </button>
                      </div>

                      {loadingProjects ? (
                        <div className="text-center py-16 text-zinc-500 text-xs font-medium">Syncing visual matrix...</div>
                      ) : projects.length === 0 ? (
                        <div className="text-center py-16 text-zinc-500 text-xs font-medium">No media synced inside active portfolio catalog.</div>
                      ) : (
                        <div className="space-y-3">
                          {projects.slice(0, 4).map((proj, idx) => (
                            <div key={proj.id} className="p-3 rounded-xl bg-[#12131a] border border-white/[0.02] flex items-center justify-between gap-4 group hover:bg-[#161722] hover:border-white/[0.08] transition-all duration-200">
                              <div className="flex items-center gap-3.5 min-w-0">
                                <div className="w-16 aspect-video bg-zinc-950 rounded-lg overflow-hidden border border-white/[0.06] relative shrink-0">
                                  {proj.coverImage ? (
                                    <img src={proj.coverImage} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center text-zinc-800"><ImageIcon size={14} /></div>
                                  )}
                                </div>
                                <div className="min-w-0 text-left">
                                  <span className="text-xs font-bold text-white block group-hover:text-[#8b5cf6] transition-colors truncate">{proj.title}</span>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[9px] text-zinc-500 block uppercase tracking-wider font-bold">{proj.category}</span>
                                    <span className="w-1 h-1 rounded-full bg-zinc-700" />
                                    <span className="text-[9px] text-[#8b5cf6] block font-bold">{getProjectRelativeTime(idx)}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-2 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">
                                <button type="button" onClick={() => handleEditClick(proj)} className="p-2 rounded-lg bg-[#0d0e15] border border-white/[0.04] text-zinc-400 hover:text-white transition-colors cursor-pointer">
                                  <Edit3 size={12} />
                                </button>
                                <button type="button" onClick={() => handleDeleteClick(proj.id)} className="p-2 rounded-lg bg-[#0d0e15] border border-white/[0.04] text-red-400/80 hover:text-red-400 hover:bg-red-500/5 transition-colors cursor-pointer">
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: CMS Events Timeline */}
                  <div className="lg:col-span-1 p-6 rounded-xl bg-[#0d0e15] border border-white/[0.04] shadow-xl shadow-black/25 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/[0.06] pb-3 text-left">CMS Events</h3>
                      <div className="space-y-5 text-left pl-1">
                        {[
                          { title: 'Project published', detail: 'Nexus campaign asset synced directly.', time: '2m ago' },
                          { title: 'Database index run', detail: 'Firestore configurations validated.', time: '1h ago' },
                          { title: 'Cloudinary CDN stream', detail: 'Reels video compressed on secure bucket.', time: '3h ago' }
                        ].map((item, idx) => (
                          <div key={idx} className="flex gap-3 relative">
                            {idx !== 2 && <div className="absolute left-1.5 top-4.5 bottom-[-20px] w-px bg-white/[0.06]" />}
                            <div className="w-3 h-3 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/30 flex items-center justify-center shrink-0 mt-0.5 relative z-10">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] shadow-sm shadow-[#8b5cf6]/50" />
                            </div>
                            <div className="space-y-1">
                              <span className="text-xs font-bold text-white block leading-none">{item.title}</span>
                              <span className="text-[10px] text-zinc-400 block leading-relaxed mt-1">{item.detail}</span>
                              <span className="text-[8px] text-[#8b5cf6] block font-bold uppercase tracking-wider mt-1">{item.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* BOTTOM ROW */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  
                  {/* Left Column: Flow Chart */}
                  <div className="lg:col-span-2 p-6 rounded-xl bg-[#0d0e15] border border-white/[0.04] shadow-xl shadow-black/25 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="text-left">
                          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Global Asset Flow</span>
                          <h3 className="text-xs font-bold text-white mt-1 uppercase tracking-wider">Upload Performance Growth</h3>
                        </div>
                        
                        <div className="flex gap-4">
                          <div className="text-right">
                            <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider block">Global Sync</span>
                            <span className="text-xs font-bold text-[#8b5cf6]">99.98%</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider block">Latency</span>
                            <span className="text-xs font-bold text-[#06b6d4]">84ms</span>
                          </div>
                        </div>
                      </div>

                      <div className="w-full h-48 relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={uploadTrendData} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                            <defs>
                              <linearGradient id="areaColorUpload" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15}/>
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid stroke="rgba(255,255,255,0.02)" strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" stroke="#52525b" fontSize={8} tickLine={false} />
                            <YAxis stroke="#52525b" fontSize={8} tickLine={false} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#11131A', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px' }} 
                              labelStyle={{ fontSize: '9px', color: '#71717a' }} 
                              itemStyle={{ fontSize: '10px', color: '#fff' }} 
                            />
                            <Area type="monotone" dataKey="uploads" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#areaColorUpload)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Platform Activity progress bars */}
                  <div className="lg:col-span-1 p-6 rounded-xl bg-[#0d0e15] border border-white/[0.04] shadow-xl shadow-black/25 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <div className="text-left">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Platform Activity</span>
                        <h3 className="text-xs font-bold text-white mt-1 uppercase tracking-wider">Active Engine</h3>
                      </div>

                      <div className="space-y-4 text-left border-t border-white/[0.06] pt-4">
                        
                        <div className="flex justify-between items-center">
                          <span className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <Globe size={12} className="text-[#8b5cf6]" />
                            API Sync
                          </span>
                          <span className="text-xs font-bold text-emerald-400">84ms (Optimal)</span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[9px] font-bold text-zinc-500 uppercase tracking-wider">
                            <span className="flex items-center gap-1.5"><Cpu size={12} className="text-[#8b5cf6]" /> CPU Load</span>
                            <span>24% CPU</span>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-950 border border-white/[0.04] rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] transition-all" style={{ width: '24%' }} />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[9px] font-bold text-zinc-500 uppercase tracking-wider">
                            <span className="flex items-center gap-1.5"><HardDrive size={12} className="text-[#8b5cf6]" /> Storage Limit</span>
                            <span>1.2 GB / 15 GB</span>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-950 border border-white/[0.04] rounded-full overflow-hidden">
                            <div className="h-full bg-[#8b5cf6]" style={{ width: '8.4%' }} />
                          </div>
                        </div>

                        <div className="flex justify-between items-center border-t border-white/[0.04] pt-3 text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
                          <span>Edge Cache</span>
                          <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Synced</span>
                        </div>

                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* TAB 2: UPLOAD STUDIO */}
            {activeTab === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center border-b border-white/[0.06] pb-4">
                  <div>
                    <h1 className="text-lg font-bold tracking-tight text-white mb-1 uppercase">
                      {editingId ? 'Edit Project Settings' : 'Creative Studio Uploader'}
                    </h1>
                    <p className="text-zinc-400 text-xs">
                      Stream media directly to global Cloudinary secure endpoints and save configurations.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => { resetForm(); setActiveTab('dashboard'); }}
                    className="p-2.5 rounded-lg bg-[#0d0e15] border border-white/[0.04] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  
                  {/* LEFT SIDE DETAILS FORM */}
                  <form onSubmit={handleSaveProject} className="lg:col-span-7 space-y-6">
                    <div className="p-5 sm:p-6 rounded-xl bg-[#0d0e15] border border-white/[0.04] space-y-4">
                      <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest pl-0.5 border-b border-white/[0.04] pb-2 text-left">Project Parameters</h2>
                      
                      <div className="space-y-2 text-left">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider pl-0.5">Project Title *</label>
                        <input 
                          required
                          type="text"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="e.g. Aura Visual Campaign"
                          className="w-full h-11 bg-zinc-950/40 border border-white/[0.06] rounded-lg px-4 text-xs text-white placeholder:text-zinc-650 focus:outline-none focus:border-[#8b5cf6]/50 focus:ring-1 focus:ring-[#8b5cf6]/10 transition-all font-medium"
                        />
                      </div>

                      <div className="space-y-2 text-left">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider pl-0.5">Description *</label>
                        <textarea 
                          required
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Provide detailed project visual specs and scope blueprints..."
                          className="w-full min-h-[120px] bg-zinc-950/40 border border-white/[0.06] rounded-lg p-4 text-xs text-white placeholder:text-zinc-655 focus:outline-none focus:border-[#8b5cf6]/50 focus:ring-1 focus:ring-[#8b5cf6]/10 transition-all resize-none font-medium leading-relaxed"
                        />
                      </div>

                      <div className="space-y-2 text-left">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider pl-0.5">Client / Partner *</label>
                        <input 
                          required
                          type="text"
                          value={client}
                          onChange={(e) => setClient(e.target.value)}
                          placeholder="e.g. Zenith Global Group"
                          className="w-full h-11 bg-zinc-950/40 border border-white/[0.06] rounded-lg px-4 text-xs text-white placeholder:text-zinc-650 focus:outline-none focus:border-[#8b5cf6]/50 focus:ring-1 focus:ring-[#8b5cf6]/10 transition-all font-medium"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2 text-left">
                          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider pl-0.5">Service Division</label>
                          <div className="relative">
                            <select 
                              value={category}
                              onChange={(e) => setCategory(e.target.value)}
                              className="w-full h-11 bg-zinc-950/40 border border-white/[0.06] rounded-lg px-4 text-xs text-white focus:outline-none focus:border-[#8b5cf6]/50 appearance-none cursor-pointer font-bold"
                            >
                              {CATEGORIES.map(cat => (
                                <option key={cat} value={cat} className="bg-zinc-900 text-white font-bold">{cat}</option>
                              ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                              <ChevronDown size={12} />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 text-left">
                          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider pl-0.5">Media Format</label>
                          <div className="relative">
                            <select 
                              value={mediaType}
                              onChange={(e) => setMediaType(e.target.value as any)}
                              className="w-full h-11 bg-zinc-950/40 border border-white/[0.06] rounded-lg px-4 text-xs text-white focus:outline-none focus:border-[#8b5cf6]/50 appearance-none cursor-pointer font-bold"
                            >
                              <option value="image" className="bg-zinc-900 text-white font-bold">Static Image</option>
                              <option value="video" className="bg-zinc-900 text-white font-bold">Video / Reel</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                              <ChevronDown size={12} />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 text-left">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider pl-0.5">Tags (Comma-separated)</label>
                        <input 
                          type="text"
                          value={tags}
                          onChange={(e) => setTags(e.target.value)}
                          placeholder="e.g. cinematic, branding, motion"
                          className="w-full h-11 bg-zinc-950/40 border border-white/[0.06] rounded-lg px-4 text-xs text-white placeholder:text-zinc-650 focus:outline-none focus:border-[#8b5cf6]/50 focus:ring-1 focus:ring-[#8b5cf6]/10 transition-all font-medium"
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-950/20 border border-white/[0.04]">
                        <div className="flex flex-col text-left">
                          <span className="text-xs font-bold text-white">Featured Portfolio Showcase</span>
                          <span className="text-[10px] text-zinc-500 mt-1">Pins this project to page hero grids dynamically.</span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={featured}
                            onChange={(e) => setFeatured(e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-9 h-5 bg-zinc-800 border border-white/[0.06] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-600 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#8b5cf6] peer-checked:after:bg-white"></div>
                        </label>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 rounded-xl bg-[#0d0e15] border border-white/[0.04] space-y-4">
                      {uploadStatus === 'uploading' && (
                        <div className="space-y-2 text-left">
                          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-[#8b5cf6]">
                            <span>Uploading assets to CDN...</span>
                            <span>{uploadProgress}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden border border-white/[0.04]">
                            <div className="h-full bg-gradient-to-r from-[#8b5cf6] to-[#0ea5e9] transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                          </div>
                        </div>
                      )}

                      {uploadStatus === 'success' && (
                        <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold uppercase tracking-wider">
                          <CheckCircle2 size={14} /> {successMessage}
                        </div>
                      )}

                      {uploadStatus === 'error' && (
                        <div className="flex items-center gap-2 text-xs text-red-400 font-semibold leading-relaxed text-left">
                          <AlertCircle size={14} className="shrink-0" />
                          <span>{errorMessage}</span>
                        </div>
                      )}

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={resetForm}
                          className="flex-grow h-11 rounded-lg text-xs font-bold uppercase tracking-widest bg-zinc-950 border border-white/[0.04] text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                        >
                          Reset
                        </button>
                        <button
                          type="submit"
                          disabled={uploadStatus === 'uploading'}
                          className="flex-grow h-11 bg-[#8b5cf6] hover:bg-[#7c3aed] disabled:opacity-50 text-white rounded-lg text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer shadow-md shadow-[#8b5cf6]/10"
                        >
                          {editingId ? 'Save Changes' : 'Publish Asset'}
                        </button>
                      </div>
                    </div>
                  </form>

                  {/* RIGHT SIDE LIVE PREVIEW */}
                  <div className="lg:col-span-5 space-y-6">
                    
                    <div className="p-5 rounded-xl bg-[#0d0e15] border border-white/[0.04] space-y-5">
                      <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest pl-0.5 border-b border-white/[0.04] pb-2 text-left">Live Asset Preview</h3>
                      
                      <div className="aspect-[16/10] rounded-xl overflow-hidden relative border border-white/[0.06] bg-zinc-950 flex items-center justify-center">
                        {thumbnailPreview ? (
                          <img src={thumbnailPreview} alt="Preview" className="w-full h-full object-cover" />
                        ) : coverImage ? (
                          <img src={coverImage} alt="Saved" className="w-full h-full object-cover" />
                        ) : (
                          <div className="text-center p-4 flex flex-col items-center gap-2.5">
                            <ImageIcon size={24} className="text-zinc-700 animate-pulse" />
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Awaiting File upload</span>
                          </div>
                        )}
                        <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-black/60 border border-white/[0.06] text-[9px] font-bold text-zinc-300 uppercase tracking-widest font-sans">
                          {category}
                        </span>
                      </div>

                      <div className="px-1 text-left">
                        <span className="text-[10px] font-bold text-[#8b5cf6] uppercase tracking-widest block mb-1">Live Card Frame</span>
                        <h4 className="text-sm font-bold text-white truncate">{title || 'Creative Campaign Title'}</h4>
                        <span className="text-xs text-zinc-500 block truncate mt-1">Client Partner: {client || 'Creative Core Partner'}</span>
                        <p className="text-xs text-zinc-400 mt-3 line-clamp-3 leading-relaxed">{description || 'Visual parameters and campaign details dynamically mapped.'}</p>
                      </div>
                    </div>

                    <div 
                      onClick={() => thumbnailInputRef.current?.click()}
                      className="p-6 rounded-xl bg-[#0d0e15] border-2 border-dashed border-white/[0.06] hover:border-[#8b5cf6]/30 hover:bg-[#8b5cf6]/5 transition-all flex flex-col items-center justify-center text-center cursor-pointer group"
                    >
                      <UploadCloud size={24} className="text-zinc-500 group-hover:text-[#8b5cf6] transition-colors mb-2.5" />
                      <span className="text-xs font-bold text-zinc-300">Set Cover Thumbnail *</span>
                      <span className="text-[9px] text-zinc-550 mt-1 uppercase tracking-wider font-extrabold">Image File (PNG, JPG)</span>
                      <input ref={thumbnailInputRef} type="file" accept="image/*" onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)} className="hidden" />
                    </div>

                    <div 
                      onClick={() => mediaInputRef.current?.click()}
                      className="p-6 rounded-xl bg-[#0d0e15] border-2 border-dashed border-white/[0.06] hover:border-[#06b6d4]/30 hover:bg-[#06b6d4]/5 transition-all flex flex-col items-center justify-center text-center cursor-pointer group"
                    >
                      <VideoIcon size={24} className="text-zinc-500 group-hover:text-[#06b6d4] transition-colors mb-2.5" />
                      <span className="text-xs font-bold text-zinc-300">Set Primary Format {mediaType === 'video' ? '(Video File)' : '(Static Image)'}</span>
                      <span className="text-[9px] text-zinc-555 mt-1 uppercase tracking-wider font-extrabold">Stream Direct to CDN</span>
                      <input ref={mediaInputRef} type="file" accept={mediaType === 'video' ? 'video/*' : 'image/*'} onChange={(e) => setMediaFile(e.target.files?.[0] || null)} className="hidden" />
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: PROJECTS MATRIX */}
            {activeTab === 'projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/[0.06] pb-4">
                  <div>
                    <h1 className="text-lg font-bold tracking-tight text-white mb-1 uppercase">Projects Matrix</h1>
                    <p className="text-zinc-400 text-xs">Browse, edit and manage portfolio visual database nodes.</p>
                  </div>
                  
                  <div className="flex gap-3">
                    <div className="flex rounded-lg bg-zinc-900 border border-white/[0.06] p-0.5">
                      <button type="button" onClick={() => setProjectLayout('table')} className={cn("p-2 rounded cursor-pointer transition-colors", projectLayout === 'table' ? 'bg-[#181622] text-white' : 'text-zinc-500 hover:text-white')}><Sliders size={13} /></button>
                      <button type="button" onClick={() => setProjectLayout('grid')} className={cn("p-2 rounded cursor-pointer transition-colors", projectLayout === 'grid' ? 'bg-[#181622] text-white' : 'text-zinc-500 hover:text-white')}><Grid size={13} /></button>
                    </div>
                    
                    <button type="button" onClick={fetchProjects} className="px-4 py-2 rounded-lg bg-[#0d0e15] border border-white/[0.04] text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors cursor-pointer">
                      Re-Index Matrix
                    </button>
                  </div>
                </div>

                {loadingProjects ? (
                  <div className="text-center py-16 text-zinc-500 text-xs">Syncing database project grid...</div>
                ) : filteredProjects.length === 0 ? (
                  <div className="text-center py-16 border border-white/[0.04] rounded-xl bg-[#0d0e15] max-w-md mx-auto">
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">No matching campaigns found.</p>
                  </div>
                ) : projectLayout === 'table' ? (
                  <div className="bg-[#0d0e15] border border-white/[0.04] rounded-xl overflow-hidden shadow-lg w-full">
                    <div className="overflow-x-auto w-full">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-white/[0.06] bg-zinc-900/30">
                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-widest pl-6">Project Parameters</th>
                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Division</th>
                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Media Type</th>
                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Featured Status</th>
                            <th className="p-4 text-xs font-bold text-zinc-500 uppercase tracking-widest text-right pr-6">Database Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.04]">
                          {filteredProjects.map((project, idx) => (
                            <React.Fragment key={project.id}>
                              <tr 
                                onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                                className="hover:bg-white/[0.01] transition-colors group cursor-pointer"
                              >
                                <td className="p-4 pl-6 text-left">
                                  <div className="flex items-center gap-4">
                                    <div className="w-16 aspect-video bg-zinc-950 border border-white/[0.06] rounded-lg overflow-hidden shrink-0">
                                      {project.coverImage ? (
                                        <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover" />
                                      ) : (
                                        <div className="w-full h-full flex items-center justify-center text-zinc-800"><ImageIcon size={14} /></div>
                                      )}
                                    </div>
                                    <div className="min-w-0">
                                      <span className="text-xs font-bold text-white block group-hover:text-[#8b5cf6] transition-colors truncate">{project.title}</span>
                                      <span className="text-[10px] text-zinc-500 block truncate mt-1 uppercase tracking-wider font-semibold">Partner: {project.client}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-4 text-left">
                                  <span className="px-3 py-1 rounded-full bg-zinc-950 border border-white/[0.04] text-[9px] font-bold text-zinc-400 uppercase tracking-widest">{project.category}</span>
                                </td>
                                <td className="p-4 text-left">
                                  <span className="flex items-center gap-2 text-xs text-zinc-300 capitalize font-semibold">
                                    {project.mediaType === 'video' ? <VideoIcon size={12} className="text-[#06B6D4]" /> : <ImageIcon size={12} className="text-[#8B5CF6]" />}
                                    {project.mediaType}
                                  </span>
                                </td>
                                <td className="p-4 text-left">
                                  {project.featured ? (
                                    <span className="px-2.5 py-0.5 rounded bg-amber-500/5 border border-amber-500/20 text-[9px] font-extrabold uppercase text-amber-400 tracking-wider">Featured Pin</span>
                                  ) : (
                                    <span className="px-2.5 py-0.5 rounded bg-zinc-950 border border-white/[0.06] text-[9px] font-bold uppercase text-zinc-550 tracking-wider">Standard</span>
                                  )}
                                </td>
                                <td className="p-4 pr-6 text-right">
                                  <div className="flex gap-2 justify-end opacity-60 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                                    <button type="button" onClick={() => handleEditClick(project)} className="p-2 rounded-lg bg-[#0d0e15] border border-white/[0.04] text-zinc-400 hover:text-white transition-colors cursor-pointer"><Edit3 size={12} /></button>
                                    <button type="button" onClick={() => handleDeleteClick(project.id)} className="p-2 rounded-lg bg-[#0d0e15] border border-white/[0.04] text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"><Trash2 size={12} /></button>
                                  </div>
                                </td>
                              </tr>

                              {expandedProject === project.id && (
                                <tr className="bg-white/[0.005]">
                                  <td colSpan={5} className="p-6 pl-6 pr-6 border-t border-white/[0.04]">
                                    <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                                      <div className="max-w-xl space-y-4 text-left font-sans">
                                        <span className="text-[10px] font-bold text-[#8b5cf6] uppercase tracking-widest block font-sans">Project blueprint details</span>
                                        <h4 className="text-sm font-bold text-white font-sans">{project.title}</h4>
                                        <p className="text-xs text-zinc-400 leading-relaxed font-sans font-medium">{project.description}</p>
                                        <div className="flex items-center gap-3 pt-2">
                                          <span className="text-[10px] text-zinc-500 uppercase font-bold">Category: {project.category}</span>
                                          <span className="w-1 h-1 rounded-full bg-zinc-700" />
                                          <span className="text-[10px] text-[#8b5cf6] uppercase font-bold">Uploaded {getProjectRelativeTime(idx)}</span>
                                        </div>
                                      </div>
                                      <div className="w-full md:w-80 aspect-video rounded-xl border border-white/[0.06] overflow-hidden bg-zinc-955 relative shrink-0">
                                        {project.mediaType === 'video' ? (
                                          <video src={project.cloudinaryUrl} controls className="w-full h-full object-cover" />
                                        ) : (
                                          <img src={project.cloudinaryUrl} alt={project.title} className="w-full h-full object-cover" />
                                        )}
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredProjects.map((project) => (
                      <div key={project.id} className="p-5 rounded-xl bg-[#0d0e15] border border-white/[0.04] relative overflow-hidden group flex flex-col justify-between min-h-[180px] text-left hover:border-[#8b5cf6]/30 transition-all duration-300">
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <span className="px-3 py-1 rounded-full bg-zinc-950 border border-white/[0.04] text-[8px] font-bold text-zinc-400 tracking-widest uppercase">{project.category}</span>
                            <span className="text-[9px] text-[#8b5cf6] font-bold uppercase tracking-wider">{project.mediaType}</span>
                          </div>
                          <h4 className="text-sm font-bold text-white group-hover:text-[#8b5cf6] transition-colors truncate">{project.title}</h4>
                          <span className="text-xs text-zinc-500 mt-1 block">Partner: {project.client}</span>
                        </div>
                        <div className="flex gap-2 justify-end border-t border-white/[0.04] pt-4 mt-6">
                          <button type="button" onClick={() => handleEditClick(project)} className="px-3.5 py-2 rounded-lg bg-zinc-950 border border-white/[0.04] text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"><Edit3 size={11} /> Edit</button>
                          <button type="button" onClick={() => handleDeleteClick(project.id)} className="px-3.5 py-2 rounded-lg bg-zinc-950 border border-white/[0.04] text-[10px] font-bold uppercase tracking-widest text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer flex items-center gap-1.5"><Trash2 size={11} /> Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 4: CATEGORIES INDEX */}
            {activeTab === 'categories' && (
              <motion.div
                key="categories"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                <div className="border-b border-white/[0.06] pb-4">
                  <h1 className="text-lg font-bold tracking-tight text-white mb-1 uppercase">Division Index</h1>
                  <p className="text-zinc-400 text-xs">Inspect service divisions and database item distribution percentages.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {CATEGORIES.map((cat) => {
                    const count = projects.filter(p => p.category === cat).length;
                    const pct = totalProjects ? Math.round((count / totalProjects) * 100) : 0;
                    return (
                      <div key={cat} className="p-5 rounded-xl bg-[#0d0e15] border border-white/[0.04] space-y-5 text-left hover:border-[#8b5cf6]/20 transition-colors duration-300">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] font-bold text-zinc-550 uppercase tracking-widest block">Division Node</span>
                            <h3 className="text-sm font-bold text-white mt-1 tracking-tight">{cat}</h3>
                          </div>
                          <span className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-white/[0.04] text-[10px] font-bold text-[#8b5cf6]">
                            {count} Items Active
                          </span>
                        </div>

                        <div className="flex items-center gap-6 border-t border-white/[0.04] pt-4">
                          <div className="w-14 h-14 relative shrink-0">
                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                              <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.02)" strokeWidth="8" fill="none" />
                              <circle cx="50" cy="50" r="40" stroke="#8b5cf6" strokeWidth="8" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * pct) / 100} className="transition-all duration-500" />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">{pct}%</div>
                          </div>

                          <div className="flex-grow space-y-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                            <div className="flex justify-between">
                              <span>Allocation Ratio</span>
                              <span className="text-zinc-350">{pct}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>System Status</span>
                              <span className="text-emerald-400">Stable Online</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* TAB 5: MEDIA VAULT */}
            {activeTab === 'media-library' && (
              <motion.div
                key="media-library"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                <div className="border-b border-white/[0.06] pb-4">
                  <h1 className="text-lg font-bold tracking-tight text-white mb-1 uppercase">Media Vault</h1>
                  <p className="text-zinc-400 text-xs">Masonry matrix of all synchronized Cloudinary CDN media assets.</p>
                </div>

                {loadingProjects ? (
                  <div className="text-center py-16 text-zinc-500 text-xs font-semibold">Syncing media gallery vault...</div>
                ) : projects.length === 0 ? (
                  <div className="text-center py-16 border border-white/[0.04] rounded-2xl bg-[#0d0e15] max-w-md mx-auto">
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">No media elements mapped inside Firestore.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                    {projects.map((project) => (
                      <div key={project.id} className="bg-[#0d0e15] border border-white/[0.04] rounded-xl overflow-hidden group relative hover:border-[#8b5cf6]/20 transition-all duration-300">
                        <div className="aspect-[16/10] bg-zinc-950 overflow-hidden relative border-b border-white/[0.04]">
                          {project.coverImage ? (
                            <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-zinc-800"><ImageIcon size={20} /></div>
                          )}
                          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 border border-white/[0.06] text-[8px] font-bold text-zinc-300 uppercase tracking-widest font-sans">
                            {project.mediaType}
                          </span>
                        </div>
                        
                        <div className="p-4 flex justify-between items-center gap-4 text-left">
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-white truncate">{project.title}</h4>
                            <span className="text-[10px] text-zinc-500 block truncate mt-1 uppercase tracking-wider font-semibold">{project.category}</span>
                          </div>
                          
                          <button
                            type="button"
                            onClick={() => copyToClipboard(project.cloudinaryUrl || project.coverImage, project.id)}
                            className="p-2 rounded-lg bg-zinc-950 border border-white/[0.04] text-zinc-400 hover:text-white transition-colors cursor-pointer relative shrink-0"
                          >
                            {clipboardStatus === project.id && (
                              <span className="absolute bottom-full mb-2 right-0 px-2 py-0.5 rounded bg-[#8b5cf6] text-[8px] font-bold text-white uppercase tracking-wider block shadow-md font-sans">Copied</span>
                            )}
                            <Copy size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 6: ANALYTICS PANEL */}
            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="space-y-8"
              >
                <div className="border-b border-white/[0.06] pb-4">
                  <h1 className="text-lg font-bold tracking-tight text-white mb-1 uppercase">Analytics Panel</h1>
                  <p className="text-zinc-400 text-xs">Advanced metrics illustrating traffic and upload performance growth.</p>
                </div>

                {mounted && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Platform Traffic */}
                    <div className="md:col-span-8 p-5 rounded-xl bg-[#0d0e15] border border-white/[0.04] space-y-5">
                      <div className="text-left">
                        <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Growth metrics</span>
                        <h3 className="text-sm font-semibold text-white mt-1 uppercase tracking-tight">Global Traffic</h3>
                      </div>
                      <div className="w-full h-64">
                        <ResponsiveContainer width="100%" height={256}>
                          <AreaChart data={uploadTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                            <CartesianGrid stroke="rgba(255,255,255,0.02)" vertical={false} />
                            <XAxis dataKey="name" stroke="#52525b" fontSize={9} tickLine={false} />
                            <YAxis stroke="#52525b" fontSize={9} tickLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#11131A', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px' }} />
                            <Area type="monotone" dataKey="views" stroke="#8b5cf6" strokeWidth={2} fillOpacity={0.06} fill="#8b5cf6" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Content Uploads */}
                    <div className="md:col-span-4 p-5 rounded-xl bg-[#0d0e15] border border-white/[0.04] space-y-5">
                      <div className="text-left">
                        <span className="text-[9px] font-bold text-[#8b5cf6] uppercase tracking-widest">Sync rates</span>
                        <h3 className="text-sm font-semibold text-white mt-1 uppercase tracking-tight">Monthly Assets</h3>
                      </div>
                      <div className="w-full h-64">
                        <ResponsiveContainer width="100%" height={256}>
                          <BarChart data={uploadTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                            <CartesianGrid stroke="rgba(255,255,255,0.02)" vertical={false} />
                            <XAxis dataKey="name" stroke="#52525b" fontSize={9} tickLine={false} />
                            <YAxis stroke="#52525b" fontSize={9} tickLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#11131A', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px' }} />
                            <Bar dataKey="uploads" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 7: SETTINGS */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                <div className="border-b border-white/[0.06] pb-4">
                  <h1 className="text-lg font-bold tracking-tight text-white mb-1 uppercase">CMS Settings</h1>
                  <p className="text-zinc-400 text-xs">Manage workspace configurations and system variables.</p>
                </div>

                <div className="max-w-xl bg-[#0d0e15] border border-white/[0.04] rounded-xl p-5 space-y-5 text-left">
                  <div className="flex items-center gap-4 border-b border-white/[0.06] pb-5">
                    <div className="w-11 h-11 rounded-lg bg-zinc-950 border border-white/[0.06] flex items-center justify-center font-bold text-[#8b5cf6] text-sm">
                      CC
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">CreativeCore Workspace</h3>
                      <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Version 1.2.0</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-xs text-zinc-400">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Associated Project Domain</span>
                      <span className="font-semibold text-zinc-300 block">creativecore-aaaef.web.app</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Cloudinary preset name</span>
                      <span className="font-semibold text-zinc-300 block">creativecore_upload</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>
    </main>
  );
}
