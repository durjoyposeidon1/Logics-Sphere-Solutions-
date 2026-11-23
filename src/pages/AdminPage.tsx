import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  subscribeAllConsultations,
  fetchAllConsultations,
  updateConsultationStatus,
  deleteConsultation,
  ConsultationRecord
} from '../services/dataService';
import { useMedia } from '../contexts/MediaContext';
import {
  PRESET_BACKGROUND_VIDEOS,
  normalizeVideoUrl,
  uploadVideoFileToCloud,
  loadCloudVideoBlobUrl
} from '../services/mediaSettingsService';
import { LogicSphereLogo } from '../components/LogicSphereLogo';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { saveLocalVideoBlob } from '../utils/videoStorage';
import { compressImage } from '../utils/imageCompressor';
import {
  subscribeAllBlogs,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  BlogPost,
  BLOG_CATEGORIES,
} from '../services/blogService';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Database,
  ShieldCheck,
  Search,
  Filter,
  Download,
  Trash2,
  ExternalLink,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  Building,
  UserCheck,
  RefreshCw,
  LogOut,
  ChevronDown,
  Copy,
  Check,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  LayoutDashboard,
  Video,
  Image as ImageIcon,
  Upload,
  Play,
  Sliders,
  Sparkles,
  Layers,
  Save,
  BookOpen,
  Plus,
  Edit3,
  FileText,
  Tag,
  Share2,
  PenTool,
  RotateCcw,
  X,
  ArrowRight
} from 'lucide-react';

const ADMIN_EMAIL = 'shantonu.mitra9@gmail.com';
const ADMIN_PASS_HASH = '2d1a9468594a1c24ec1964898c505a6118fd99bfe723f7a16d86321d3a34003e';
const ADMIN_SESSION_KEY = 'logicsphere_admin_session';

async function sha256Hex(message: string): Promise<string> {
  const bytes = new TextEncoder().encode(message);
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Pure-JS SHA-256 fallback when crypto.subtle is unavailable
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  const W = new Uint32Array(64);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) W[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
      const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H.map((v) => v.toString(16).padStart(8, '0')).join('');
}

export const AdminPage: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const {
    settings: mediaSettings,
    updateVideoSettings,
    setCustomLogo,
    setFounderPhoto,
    setAgencyOfficePhoto
  } = useMedia();

  const [searchParams, setSearchParams] = useSearchParams();
  const resolveTabParam = (tab: string | null): 'leads' | 'media' | 'blogs' => {
    if (tab === 'blogs' || tab === 'media' || tab === 'leads') return tab;
    return 'leads';
  };
  const [activeTab, setActiveTabState] = useState<'leads' | 'media' | 'blogs'>(() =>
    resolveTabParam(searchParams.get('tab'))
  );
  const [refreshingLeads, setRefreshingLeads] = useState(false);

  const setActiveTab = (tab: 'leads' | 'media' | 'blogs') => {
    setActiveTabState(tab);
    setSearchParams({ tab }, { replace: true });
  };

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab === 'blogs' || paramTab === 'media' || paramTab === 'leads') {
      setActiveTabState(paramTab);
    }
  }, [searchParams]);

  const [inquiries, setInquiries] = useState<ConsultationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'reviewed' | 'contacted' | 'completed'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Email & Password Login States (never pre-filled or auto-filled)
  const [inputEmail, setInputEmail] = useState('');
  const [inputPassword, setInputPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [emailFieldUnlocked, setEmailFieldUnlocked] = useState(false);
  const [passFieldUnlocked, setPassFieldUnlocked] = useState(false);
  const [isPasswordAuthed, setIsPasswordAuthed] = useState<boolean>(() => {
    try {
      // Clear any legacy persistent auth keys so password is strictly enforced per session
      localStorage.removeItem('logicsphere_admin_auth');
      localStorage.removeItem('logicsphere_admin_email');
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Media Manager Local States
  const [videoUrlInput, setVideoUrlInput] = useState(mediaSettings.videoBackground.videoUrl);
  const [videoTitleInput, setVideoTitleInput] = useState(mediaSettings.videoBackground.title || '');
  const [videoEnabled, setVideoEnabled] = useState(mediaSettings.videoBackground.enabled);
  const [overlayOpacity, setOverlayOpacity] = useState(mediaSettings.videoBackground.overlayOpacity ?? 0.82);
  const [videoBlur, setVideoBlur] = useState(mediaSettings.videoBackground.blur ?? 0);
  const [mediaSaveSuccess, setMediaSaveSuccess] = useState<string | null>(null);
  const [isSavingMedia, setIsSavingMedia] = useState(false);

  // Video Upload & File handling states
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);
  const [videoUploadProgress, setVideoUploadProgress] = useState<number | null>(null);
  const [videoPreviewSrc, setVideoPreviewSrc] = useState<string>(
    mediaSettings.videoBackground.videoUrl || PRESET_BACKGROUND_VIDEOS[0].url
  );

  // Logo Manager States
  const [selectedLogoFile, setSelectedLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(mediaSettings.customImages.customLogo);
  const [isSavingLogo, setIsSavingLogo] = useState(false);

  const logoFileInputRef = useRef<HTMLInputElement>(null);
  const founderFileInputRef = useRef<HTMLInputElement>(null);
  const officeFileInputRef = useRef<HTMLInputElement>(null);
  const videoFileInputRef = useRef<HTMLInputElement>(null);
  const blogCoverFileInputRef = useRef<HTMLInputElement>(null);

  // Blog Manager States
  const [blogsList, setBlogsList] = useState<BlogPost[]>([]);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState<string>('Google Ads');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogCoverImage, setBlogCoverImage] = useState('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80');
  const [blogTags, setBlogTags] = useState('ROAS, Performance Marketing, Lead Gen');
  const [blogReadingTime, setBlogReadingTime] = useState('5 min read');
  const [blogAuthorName, setBlogAuthorName] = useState('Shantono Mitra');
  const [blogAuthorTitle, setBlogAuthorTitle] = useState('Founder & CEO, LogicSphere Solutions');
  const navigate = useNavigate();
  const [blogPublished, setBlogPublished] = useState(true);
  const [isSubmittingBlog, setIsSubmittingBlog] = useState(false);
  const [isUploadingBlogCover, setIsUploadingBlogCover] = useState(false);
  const [blogMessage, setBlogMessage] = useState<string | null>(null);
  const [blogStatusType, setBlogStatusType] = useState<'success' | 'error' | null>(null);
  const [confirmDeleteBlogId, setConfirmDeleteBlogId] = useState<string | null>(null);
  const [justSavedPost, setJustSavedPost] = useState<BlogPost | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [newlyCreatedId, setNewlyCreatedId] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    setVideoUrlInput(mediaSettings.videoBackground.videoUrl);
    setVideoTitleInput(mediaSettings.videoBackground.title || '');
    setVideoEnabled(mediaSettings.videoBackground.enabled);
    setOverlayOpacity(mediaSettings.videoBackground.overlayOpacity ?? 0.82);
    setVideoBlur(mediaSettings.videoBackground.blur ?? 0);
  }, [mediaSettings]);

  // Strict password enforcement: nobody can enter without entering the valid admin password
  const isAuthorized = isPasswordAuthed;

  // Real-time Inquiries listener
  useEffect(() => {
    if (!isAuthorized) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const unsubscribeInquiries = subscribeAllConsultations(
      (data) => {
        setInquiries(data);
        setLoading(false);
      },
      (err) => {
        console.error('Failed to load inquiries:', err);
        setError('Error synchronizing with Firestore database. Please verify network connection.');
        setLoading(false);
      }
    );

    const unsubscribeBlogs = subscribeAllBlogs((data) => {
      setBlogsList(data);
    });

    return () => {
      unsubscribeInquiries();
      unsubscribeBlogs();
    };
  }, [isAuthorized]);

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsAuthenticating(true);

    try {
      const emailClean = inputEmail.trim().toLowerCase();
      const passClean = inputPassword.trim();
      const passHash = await sha256Hex(passClean);

      if (emailClean === ADMIN_EMAIL && passHash === ADMIN_PASS_HASH) {
        setIsPasswordAuthed(true);
        setInputPassword('');
        setInputEmail('');
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } else {
        setLoginError('Invalid email or password. Please verify your credentials.');
      }
    } catch {
      setLoginError('Authentication check failed. Please try again.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = async () => {
    setIsPasswordAuthed(false);
    setInputEmail('');
    setInputPassword('');
    setEmailFieldUnlocked(false);
    setPassFieldUnlocked(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      localStorage.removeItem('logicsphere_admin_auth');
      localStorage.removeItem('logicsphere_admin_email');
    } catch {
      // ignore storage errors
    }
    if (currentUser) {
      try {
        await logout();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleStatusChange = async (id: string, newStatus: ConsultationRecord['status']) => {
    try {
      await updateConsultationStatus(id, newStatus);
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleConfirmDelete = async (id: string) => {
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    setConfirmDeleteId(null);

    try {
      await deleteConsultation(id);
    } catch (err) {
      console.error('Failed to delete inquiry:', err);
    }
  };

  const handleRefreshLeads = async () => {
    setRefreshingLeads(true);
    setError(null);
    try {
      const fresh = await fetchAllConsultations();
      setInquiries(fresh);
    } catch (err) {
      console.error('Manual refresh leads failed:', err);
      setError('Could not fetch leads from Firestore. Please check your connection.');
    } finally {
      setRefreshingLeads(false);
    }
  };

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const exportToCSV = () => {
    if (inquiries.length === 0) return;

    const headers = ['Inquiry ID', 'Name', 'Company', 'Email', 'Phone', 'Service', 'Status', 'Date', 'Message'];
    const rows = inquiries.map((inq) => [
      inq.id,
      `"${inq.name.replace(/"/g, '""')}"`,
      `"${(inq.company || '').replace(/"/g, '""')}"`,
      inq.email,
      inq.phone || '',
      inq.service,
      inq.status,
      inq.createdAt,
      `"${(inq.businessGoal || inq.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `logicsphere_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Synchronize local states with mediaSettings from Firestore
  useEffect(() => {
    setVideoUrlInput(mediaSettings.videoBackground.videoUrl);
    setVideoTitleInput(mediaSettings.videoBackground.title || '');
    setVideoEnabled(mediaSettings.videoBackground.enabled);
    setOverlayOpacity(mediaSettings.videoBackground.overlayOpacity ?? 0.82);
    setVideoBlur(mediaSettings.videoBackground.blur ?? 0);
    setLogoPreview(mediaSettings.customImages.customLogo);

    if (
      mediaSettings.videoBackground.videoUrl === 'cloud_chunked_video' &&
      mediaSettings.videoBackground.chunkCount
    ) {
      loadCloudVideoBlobUrl(
        mediaSettings.videoBackground.chunkCount,
        mediaSettings.videoBackground.updatedAt || 0,
        mediaSettings.videoBackground.mimeType || 'video/mp4'
      ).then((blobUrl) => {
        if (blobUrl) setVideoPreviewSrc(blobUrl);
      });
    } else {
      setVideoPreviewSrc(
        mediaSettings.videoBackground.videoUrl || PRESET_BACKGROUND_VIDEOS[0].url
      );
    }
  }, [mediaSettings]);

  // Video Settings Save with Cloud Chunking & Normalization
  const handleSaveVideoSettings = async () => {
    setIsSavingMedia(true);
    setMediaSaveSuccess(null);
    try {
      if (selectedVideoFile) {
        // 1. Upload chunks to Google Firebase Firestore
        const result = await uploadVideoFileToCloud(selectedVideoFile, (pct) => {
          setVideoUploadProgress(pct);
        });

        // 2. Persist media settings in Firestore
        await updateVideoSettings({
          enabled: videoEnabled,
          videoUrl: result.videoUrl,
          title: videoTitleInput.trim() || selectedVideoFile.name,
          overlayOpacity,
          blur: videoBlur,
          chunkCount: result.chunkCount,
          updatedAt: result.updatedAt,
          mimeType: selectedVideoFile.type || 'video/mp4',
        });

        setSelectedVideoFile(null);
        setVideoUploadProgress(null);
      } else {
        // 2. Normalize and save URL or preset
        const normalized = normalizeVideoUrl(videoUrlInput);
        await updateVideoSettings({
          enabled: videoEnabled,
          videoUrl: normalized || PRESET_BACKGROUND_VIDEOS[0].url,
          title: videoTitleInput.trim() || 'Custom Agency Video',
          overlayOpacity,
          blur: videoBlur,
          updatedAt: Date.now(),
        });
      }

      setMediaSaveSuccess('Background video saved to Google Firebase and synced live across all browsers and mobile devices.');
      setTimeout(() => setMediaSaveSuccess(null), 5000);
    } catch (err) {
      console.error('Error saving video settings:', err);
      alert('Failed to save video settings. Please try again.');
    } finally {
      setIsSavingMedia(false);
      setVideoUploadProgress(null);
    }
  };

  // Preset Video Choice
  const handleSelectPresetVideo = (preset: typeof PRESET_BACKGROUND_VIDEOS[0]) => {
    setSelectedVideoFile(null);
    setVideoUploadProgress(null);
    setVideoUrlInput(preset.url);
    setVideoPreviewSrc(preset.url);
    setVideoTitleInput(preset.label);
    setVideoEnabled(true);
  };

  // Local Video Upload File handler with instant local preview
  const handleLocalVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit: up to 25MB for web video
    if (file.size > 25 * 1024 * 1024) {
      alert('Video file must be smaller than 25MB. Please select a smaller video file.');
      return;
    }

    setSelectedVideoFile(file);
    setVideoTitleInput(file.name.replace(/\.[^/.]+$/, ''));
    setVideoEnabled(true);
    setVideoUrlInput('cloud_chunked_video');

    // Instant local preview
    const previewUrl = URL.createObjectURL(file);
    setVideoPreviewSrc(previewUrl);
  };

  // Logo File Change (PNG/SVG/WebP with transparency support)
  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setSelectedLogoFile(file);
      // If PNG or SVG, preserve transparency!
      const mime = file.type === 'image/svg+xml' ? undefined : (file.type === 'image/png' ? 'image/png' : 'image/jpeg');
      const compressed = await compressImage(file, 800, 300, 0.95, mime as any);
      setLogoPreview(compressed);
    } catch (err) {
      console.error('Logo process error:', err);
      alert('Error processing logo. Please upload a valid PNG or SVG file.');
    }
  };

  // Save Logo across whole website
  const handleSaveLogo = async () => {
    if (!logoPreview) return;
    setIsSavingLogo(true);
    setMediaSaveSuccess(null);
    try {
      await setCustomLogo(logoPreview);
      setMediaSaveSuccess('Official logo saved to Google Firebase Cloud Firestore and updated live across the Navbar, Footer, and Modals.');
      setSelectedLogoFile(null);
      setTimeout(() => setMediaSaveSuccess(null), 5000);
    } catch (err) {
      console.error('Save logo error:', err);
      alert('Could not save logo. Please check your internet connection.');
    } finally {
      setIsSavingLogo(false);
    }
  };

  // Reset to default vector emblem
  const handleResetLogo = async () => {
    if (!confirm('Are you sure you want to reset to the default vector logo?')) return;
    setIsSavingLogo(true);
    try {
      await setCustomLogo(null);
      setLogoPreview(null);
      setSelectedLogoFile(null);
      setMediaSaveSuccess('Logo successfully reset to the default official vector emblem.');
      setTimeout(() => setMediaSaveSuccess(null), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSavingLogo(false);
    }
  };

  // Compressed Founder Photo Upload
  const handleFounderPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const compressed = await compressImage(file, 1200, 1200, 0.82);
      await setFounderPhoto(compressed);
      setMediaSaveSuccess("Shantono Mitra's photo saved to Google Firebase Cloud Firestore & synced across all browsers and devices!");
      setTimeout(() => setMediaSaveSuccess(null), 4000);
    } catch (err) {
      console.error('Image upload error:', err);
    }
  };

  // Compressed Agency Workspace Photo Upload
  const handleOfficePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const compressed = await compressImage(file, 1200, 1200, 0.82);
      await setAgencyOfficePhoto(compressed);
      setMediaSaveSuccess('Agency workspace photo saved to Google Firebase Cloud Firestore & synced!');
      setTimeout(() => setMediaSaveSuccess(null), 4000);
    } catch (err) {
      console.error('Office photo upload error:', err);
    }
  };

  // Blog Cover Photo Upload (with size check, JPEG compression & instant state)
  const handleBlogCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 12 * 1024 * 1024) {
      alert('Image file must be smaller than 12MB.');
      return;
    }

    setIsUploadingBlogCover(true);
    try {
      // Compress to high-efficiency JPEG (1000x650, quality 0.78) for fast Firestore write & mobile display
      const compressed = await compressImage(file, 1000, 650, 0.78, 'image/jpeg');
      setBlogCoverImage(compressed);
      setBlogMessage('Cover image optimized and loaded successfully!');
      setBlogStatusType('success');
      setTimeout(() => {
        setBlogMessage(null);
        setBlogStatusType(null);
      }, 4000);
    } catch (err) {
      console.error('Blog cover image error:', err);
      setBlogMessage('Failed to upload image. Please select another image file.');
      setBlogStatusType('error');
    } finally {
      setIsUploadingBlogCover(false);
      if (e.target) e.target.value = '';
    }
  };

  // Blog Form Submit (Create or Update)
  const handleSaveBlogPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim()) {
      alert('Please enter an article title.');
      return;
    }
    if (!blogContent.trim()) {
      alert('Please enter the article body content.');
      return;
    }

    setIsSubmittingBlog(true);
    setBlogMessage(null);
    setBlogStatusType(null);

    const tagsArray = blogTags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    // Support clean URL slugs without generating blank strings
    let slug = blogTitle
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (!slug) {
      slug = `post-${Date.now()}`;
    }

    const finalCover =
      blogCoverImage.trim() ||
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80';
    const finalExcerpt =
      blogExcerpt.trim() ||
      blogContent.slice(0, 160).replace(/[#*`_]/g, '').trim() + '...';

    try {
      if (editingBlogId) {
        // Update existing post
        const updated = await updateBlogPost(editingBlogId, {
          title: blogTitle.trim(),
          slug,
          category: blogCategory,
          excerpt: finalExcerpt,
          content: blogContent,
          coverImage: finalCover,
          tags: tagsArray.length > 0 ? tagsArray : ['Growth Strategy', 'ROAS'],
          readingTime: blogReadingTime || '5 min read',
          published: blogPublished,
          author: {
            name: blogAuthorName || 'Shantono Mitra',
            title: blogAuthorTitle || 'Founder & CEO, LogicSphere Solutions',
          },
        });

        if (updated) {
          setBlogsList((prev) =>
            prev.map((b) => (b.id === editingBlogId ? updated : b))
          );
          setJustSavedPost(updated);
          setNewlyCreatedId(editingBlogId);
          setShowSuccessModal(true);
        }
        setBlogMessage('Blog post updated successfully and published live!');
        setBlogStatusType('success');
      } else {
        // Create new post
        const createdPost = await createBlogPost({
          title: blogTitle.trim(),
          slug,
          category: blogCategory,
          excerpt: finalExcerpt,
          content: blogContent,
          coverImage: finalCover,
          tags: tagsArray.length > 0 ? tagsArray : ['Growth Strategy', 'ROAS'],
          readingTime: blogReadingTime || '5 min read',
          published: blogPublished,
          author: {
            name: blogAuthorName || 'Shantono Mitra',
            title: blogAuthorTitle || 'Founder & CEO, LogicSphere Solutions',
          },
        });

        setBlogsList((prev) => [createdPost, ...prev.filter((b) => b.id !== createdPost.id)]);
        setJustSavedPost(createdPost);
        setNewlyCreatedId(createdPost.id);
        setShowSuccessModal(true);
        setBlogMessage('New blog post saved and published live on the website!');
        setBlogStatusType('success');
      }

      // Reset form fields
      setEditingBlogId(null);
      setBlogTitle('');
      setBlogExcerpt('');
      setBlogContent('');
      setBlogCoverImage('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80');
      setBlogTags('ROAS, Performance Marketing, Lead Gen');
      setBlogReadingTime('5 min read');
      setTimeout(() => {
        setBlogMessage(null);
        setBlogStatusType(null);
      }, 7000);
    } catch (err: any) {
      console.error('Error saving blog post:', err);
      const msg = err?.message || 'Please verify your internet connection and fields.';
      setBlogMessage(`Error saving blog post: ${msg}`);
      setBlogStatusType('error');
    } finally {
      setIsSubmittingBlog(false);
    }
  };

  const handleEditBlog = (post: BlogPost) => {
    setEditingBlogId(post.id);
    setBlogTitle(post.title);
    setBlogCategory(post.category);
    setBlogExcerpt(post.excerpt);
    setBlogContent(post.content);
    setBlogCoverImage(post.coverImage);
    setBlogTags(post.tags.join(', '));
    setBlogReadingTime(post.readingTime);
    setBlogAuthorName(post.author.name);
    setBlogAuthorTitle(post.author.title);
    setBlogPublished(post.published);
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  const handleDeleteBlog = async (id: string) => {
    setBlogsList((prev) => prev.filter((b) => b.id !== id));
    setConfirmDeleteBlogId(null);
    try {
      await deleteBlogPost(id);
    } catch (err) {
      console.error('Error deleting blog post from Firestore:', err);
    }
  };

  const handleShare = (post: BlogPost) => {
    const url = `${window.location.origin}/blog/${post.slug}`;
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  // Filtered inquiries
  const filtered = inquiries.filter((inq) => {
    const matchesStatus = statusFilter === 'all' || inq.status === statusFilter;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      inq.id.toLowerCase().includes(query) ||
      inq.name.toLowerCase().includes(query) ||
      (inq.company && inq.company.toLowerCase().includes(query)) ||
      (inq.email && inq.email.toLowerCase().includes(query)) ||
      (inq.phone && inq.phone.includes(query)) ||
      inq.service.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  // If NOT authorized, render the Admin Login Screen
  if (!isAuthorized) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#F7FAFC] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-7 sm:p-9 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
              <LayoutDashboard className="w-7 h-7" />
            </div>

            <h1
              className="text-2xl font-black text-[#071A2F] pt-2"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Leads Dashboard Login
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Access inquiries, blog editor & cloud media manager.
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          {/* Email & Password Form (autofill disabled) */}
          <form onSubmit={handlePasswordLogin} autoComplete="off" className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  name="admin_identifier"
                  required
                  autoComplete="off"
                  readOnly={!emailFieldUnlocked}
                  onFocus={() => setEmailFieldUnlocked(true)}
                  onMouseDown={() => setEmailFieldUnlocked(true)}
                  value={inputEmail}
                  onChange={(e) => setInputEmail(e.target.value)}
                  placeholder="Enter admin email"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="admin_passkey"
                  required
                  autoComplete="new-password"
                  readOnly={!passFieldUnlocked}
                  onFocus={() => setPassFieldUnlocked(true)}
                  onMouseDown={() => setPassFieldUnlocked(true)}
                  value={inputPassword}
                  onChange={(e) => setInputPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white bg-[#071A2F] hover:bg-[#0D2A4A] shadow-lg shadow-[#071A2F]/20 hover:shadow-[#071A2F]/30 transition-all cursor-pointer text-sm disabled:opacity-60"
            >
              <Lock className="w-4 h-4 text-[#2EA8FF]" />
              <span>{isAuthenticating ? 'Verifying...' : 'Log In to Dashboard'}</span>
            </button>
          </form>

        </div>
      </div>
    );
  }

  const counts = {
    total: inquiries.length,
    pending: inquiries.filter((i) => i.status === 'pending').length,
    contacted: inquiries.filter((i) => i.status === 'contacted' || i.status === 'reviewed').length,
    completed: inquiries.filter((i) => i.status === 'completed').length,
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F7FAFC]">
      {/* Top Banner */}
      <section className="bg-[#071A2F] text-white py-10 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2.5 flex-wrap">
                <LogicSphereLogo variant="light" size="sm" />
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider">
                  <Database className="w-3.5 h-3.5" />
                  <span>Google Cloud Firebase Firestore Sync</span>
                </div>
              </div>
              <h1
                className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Executive Command Center & Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Admin: <strong className="text-[#2EA8FF]">{ADMIN_EMAIL}</strong> &bull; Changes instantly sync to Cloud Firebase across all mobile phones & browsers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {activeTab === 'leads' && (
                <>
                  <button
                    type="button"
                    onClick={handleRefreshLeads}
                    disabled={refreshingLeads}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-all cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw className={`w-4 h-4 text-[#2EA8FF] ${refreshingLeads ? 'animate-spin' : ''}`} />
                    <span>{refreshingLeads ? 'Refreshing...' : 'Refresh Leads'}</span>
                  </button>
                  <button
                    onClick={exportToCSV}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#2EA8FF]" />
                    <span>Export CSV</span>
                  </button>
                </>
              )}

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 text-xs font-bold transition-all cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          </div>

          {/* Navigation Tabs (Mobile Scrollable) */}
          <div className="flex items-center gap-3 mt-8 border-b border-slate-800 overflow-x-auto pb-0.5 no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTab('leads')}
              className={`pb-3.5 px-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'leads'
                  ? 'border-[#2EA8FF] text-[#2EA8FF]'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Leads & Inquiries CRM</span>
              <span className="px-2 py-0.5 rounded-full text-[11px] bg-white/10 text-white font-mono">
                {counts.total}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('blogs')}
              className={`pb-3.5 px-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'blogs'
                  ? 'border-[#2EA8FF] text-[#2EA8FF]'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Blog Manager</span>
              <span className="px-2 py-0.5 rounded-full text-[11px] bg-[#2EA8FF]/20 text-[#2EA8FF] font-mono">
                {blogsList.length} Posts
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('media')}
              className={`pb-3.5 px-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'media'
                  ? 'border-[#2EA8FF] text-[#2EA8FF]'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>Logo &amp; Video Media</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 font-bold">
                Cloud Synced
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Body Content based on active tab */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        
        {/* Success Banner */}
        {mediaSaveSuccess && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center gap-3 animate-in fade-in duration-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="font-semibold">{mediaSaveSuccess}</span>
          </div>
        )}

        {/* TAB 1: LEADS & INQUIRIES */}
        {activeTab === 'leads' && (
          <div>
            {/* KPI Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Total Inquiries</span>
                <div className="text-3xl font-black text-[#071A2F] mt-1">{counts.total}</div>
                <span className="text-[11px] text-slate-400 mt-0.5 block">Stored in Cloud Database</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-sm bg-amber-50/20">
                <span className="text-xs text-amber-600 font-bold uppercase tracking-wider block">New / Pending</span>
                <div className="text-3xl font-black text-amber-600 mt-1">{counts.pending}</div>
                <span className="text-[11px] text-slate-400 mt-0.5 block">Awaiting response</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-blue-200/80 shadow-sm bg-blue-50/20">
                <span className="text-xs text-[#0070F3] font-bold uppercase tracking-wider block">Contacted</span>
                <div className="text-3xl font-black text-[#0070F3] mt-1">{counts.contacted}</div>
                <span className="text-[11px] text-slate-400 mt-0.5 block">In communication</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-sm bg-emerald-50/20">
                <span className="text-xs text-emerald-600 font-bold uppercase tracking-wider block">Completed</span>
                <div className="text-3xl font-black text-emerald-600 mt-1">{counts.completed}</div>
                <span className="text-[11px] text-slate-400 mt-0.5 block">Converted / Closed</span>
              </div>
            </div>

            {/* Database Search & Status Filter Controls */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by ID, Name, Phone, Email..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#071A2F] focus:outline-none focus:ring-2 focus:ring-[#2EA8FF]"
                />
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
                {(['all', 'pending', 'contacted', 'completed'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer whitespace-nowrap ${
                      statusFilter === status
                        ? 'bg-[#071A2F] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {status === 'all' ? 'All Leads' : status}
                  </button>
                ))}
              </div>
            </div>

            {/* Inquiries List */}
            {loading ? (
              <div className="py-20 text-center bg-white rounded-2xl border border-slate-200 shadow-sm">
                <RefreshCw className="w-8 h-8 text-[#0070F3] animate-spin mx-auto mb-3" />
                <p className="text-sm text-slate-600">Connecting to Cloud Firestore database...</p>
              </div>
            ) : error ? (
              <div className="p-6 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-sm">
                {error}
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center bg-white rounded-2xl border border-slate-200 shadow-sm">
                <Database className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-700">No Inquiries Found</h3>
                <p className="text-xs text-slate-400 mt-1">
                  {searchQuery ? 'Try adjusting your search criteria.' : 'Client inquiries submitted via the website will appear here in real-time.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((inq) => {
                  const formattedDate = new Date(inq.createdAt).toLocaleString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  const phoneClean = inq.phone ? inq.phone.replace(/[^0-9]/g, '') : '';
                  const whatsappUrl = phoneClean
                    ? `https://wa.me/${phoneClean}?text=Hello%20${encodeURIComponent(inq.name)},%20this%20is%20Shantono%20Mitra%20from%20LogicSphere%20Solutions%20regarding%20your%20inquiry.`
                    : null;

                  return (
                    <div
                      key={inq.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow relative"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        {/* Left: Lead Identity */}
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base sm:text-lg font-bold text-[#071A2F]">
                              {inq.name}
                            </span>

                            {inq.company && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                                <Building className="w-3 h-3 text-slate-400" />
                                <span>{inq.company}</span>
                              </span>
                            )}

                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0070F3]/10 text-xs font-bold text-[#0070F3]">
                              {inq.service}
                            </span>
                          </div>

                          {/* Contact Channels */}
                          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                            {inq.phone && (
                              <div className="flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-slate-400" />
                                <span className="font-mono">{inq.phone}</span>
                                {whatsappUrl && (
                                  <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[#25D366] hover:underline font-bold ml-1"
                                  >
                                    <MessageCircle className="w-3.5 h-3.5 fill-[#25D366] text-white" />
                                    <span>Reply on WhatsApp</span>
                                  </a>
                                )}
                              </div>
                            )}

                            {inq.email && (
                              <div className="flex items-center gap-1.5">
                                <Mail className="w-3.5 h-3.5 text-slate-400" />
                                <a href={`mailto:${inq.email}`} className="text-[#0070F3] hover:underline">
                              {inq.email}
                            </a>
                          </div>
                        )}

                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{formattedDate}</span>
                        </div>
                      </div>

                      {/* Message / Requirements */}
                      {(inq.businessGoal || inq.notes) && (
                        <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                          <strong className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                            Inquiry Message / Business Goals:
                          </strong>
                          {inq.businessGoal || inq.notes}
                        </div>
                      )}
                    </div>

                    {/* Right: Status and Quick Actions */}
                    <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                      <button
                        type="button"
                        onClick={() => handleCopyId(inq.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-mono text-slate-600 transition-colors cursor-pointer"
                        title="Click to copy Inquiry ID"
                      >
                        {copiedId === inq.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-slate-400" />
                            <span>{inq.id}</span>
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-2">
                        <select
                          value={inq.status}
                          onChange={(e) => handleStatusChange(inq.id, e.target.value as ConsultationRecord['status'])}
                          className={`text-xs font-bold rounded-xl px-3 py-1.5 border focus:outline-none cursor-pointer ${
                            inq.status === 'completed'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : inq.status === 'contacted'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          <option value="pending">🟡 Pending</option>
                          <option value="contacted">🔵 Contacted</option>
                          <option value="completed">🟢 Completed</option>
                        </select>

                        {confirmDeleteId === inq.id ? (
                          <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-2 py-1 rounded-xl animate-in fade-in duration-150">
                            <span className="text-[11px] font-bold text-rose-700">Delete?</span>
                            <button
                              type="button"
                              onClick={() => handleConfirmDelete(inq.id)}
                              className="px-2 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition-colors cursor-pointer"
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-0.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(inq.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Delete inquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    )}

    {/* TAB 2: BLOG MANAGER */}
    {activeTab === 'blogs' && (
      <div className="space-y-8 pb-12">
        {blogMessage && (
          <div
            className={`p-4 rounded-2xl border text-xs sm:text-sm flex items-center gap-3 shadow-sm ${
              blogStatusType === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {blogStatusType === 'error' ? (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            )}
            <span className="font-semibold">{blogMessage}</span>
          </div>
        )}

        {/* Blog Post Editor Form */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold text-[#0070F3] uppercase tracking-wider mb-2">
                <PenTool className="w-3.5 h-3.5" />
                <span>Google Firebase Live Blog Publisher</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#071A2F]">
                {editingBlogId ? 'Edit Blog Post' : 'Write New Article'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Articles published here are saved directly to Firebase Cloud and updated live across all devices.
              </p>
            </div>

            {editingBlogId && (
              <button
                type="button"
                onClick={() => {
                  setEditingBlogId(null);
                  setBlogTitle('');
                  setBlogContent('');
                  setBlogExcerpt('');
                  setBlogCoverImage('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80');
                }}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSaveBlogPost} className="mt-6 space-y-5">
            {/* Title & Category */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-8">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  placeholder="e.g. How Google Search Ads Scale B2B Client Acquisition"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0070F3]"
                />
              </div>

              <div className="md:col-span-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Category *
                </label>
                <select
                  value={blogCategory}
                  onChange={(e) => setBlogCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0070F3] cursor-pointer"
                >
                  {BLOG_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Summary / Excerpt (Displayed on article cards)
              </label>
              <textarea
                rows={2}
                value={blogExcerpt}
                onChange={(e) => setBlogExcerpt(e.target.value)}
                placeholder="Brief summary of the article that appears on the blog cards and preview..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm focus:outline-none focus:ring-2 focus:ring-[#0070F3]"
              />
            </div>

            {/* Full Content */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Full Article Content *
                </label>
                <span className="text-[11px] text-slate-400">
                  Tip: Subheaders can start with <code>### Subheading</code>
                </span>
              </div>
              <textarea
                rows={10}
                required
                value={blogContent}
                onChange={(e) => setBlogContent(e.target.value)}
                placeholder="Write your article here. You can write paragraphs, bullet points, and headers..."
                className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-[#071A2F] text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#0070F3] leading-relaxed font-sans"
              />
            </div>

            {/* Cover Image & Metadata */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-2 border-t border-slate-100">
              <div className="md:col-span-6 space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Cover Image (Upload photo or paste URL)
                </label>

                {/* Live Cover Preview Thumbnail */}
                {blogCoverImage && (
                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <img
                      src={blogCoverImage}
                      alt="Cover Preview"
                      className="w-16 h-12 object-cover rounded-lg border border-slate-300 shadow-xs shrink-0 bg-slate-100"
                    />
                    <div className="flex-grow min-w-0">
                      <span className="text-[11px] font-bold text-slate-700 block truncate">
                        {blogCoverImage.startsWith('data:') ? 'Custom Photo Uploaded' : 'Online Image Linked'}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                        <Check className="w-3 h-3" /> Ready to publish
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setBlogCoverImage(
                          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
                        )
                      }
                      className="text-[10px] text-slate-500 hover:text-slate-800 font-semibold px-2 py-1 rounded bg-slate-200 hover:bg-slate-300 transition-colors cursor-pointer shrink-0"
                    >
                      Default
                    </button>
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={blogCoverImage}
                    onChange={(e) => setBlogCoverImage(e.target.value)}
                    placeholder="Paste image URL (https://...) or click Upload"
                    className="flex-grow px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-[#071A2F] focus:outline-none focus:ring-1 focus:ring-[#0070F3]"
                  />
                  <input
                    type="file"
                    ref={blogCoverFileInputRef}
                    accept="image/*"
                    onChange={handleBlogCoverUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={isUploadingBlogCover}
                    onClick={() => blogCoverFileInputRef.current?.click()}
                    className="px-4 py-2 rounded-xl bg-[#071A2F] hover:bg-[#0D2A4A] text-white text-xs font-bold whitespace-nowrap cursor-pointer flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    {isUploadingBlogCover ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 text-[#2EA8FF] animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-3.5 h-3.5 text-[#2EA8FF]" />
                        <span>Upload Photo</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Tags
                </label>
                <input
                  type="text"
                  value={blogTags}
                  onChange={(e) => setBlogTags(e.target.value)}
                  placeholder="e.g. ROAS, Google Ads, B2B"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-[#071A2F]"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Reading Time
                </label>
                <input
                  type="text"
                  value={blogReadingTime}
                  onChange={(e) => setBlogReadingTime(e.target.value)}
                  placeholder="e.g. 5 min read"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-[#071A2F]"
                />
              </div>
            </div>

            {/* Author & Publish Status */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-4 text-xs">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={blogPublished}
                    onChange={(e) => setBlogPublished(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#0070F3]"
                  />
                  <span>Published (Live on website)</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmittingBlog}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-bold text-white bg-[#0070F3] hover:bg-blue-600 shadow-md shadow-blue-500/25 transition-all cursor-pointer text-xs sm:text-sm disabled:opacity-60"
              >
                {isSubmittingBlog ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>Saving to Google Firebase...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>
                      {editingBlogId
                        ? 'Update Post'
                        : 'Publish Post to Website'}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Mobile-Friendly Status Notification (Right under submit button) */}
            {blogMessage && (
              <div
                className={`p-4 rounded-2xl border text-xs sm:text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs animate-in fade-in duration-200 ${
                  blogStatusType === 'error'
                    ? 'bg-rose-50 border-rose-200 text-rose-800'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {blogStatusType === 'error' ? (
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  <span className="font-bold">{blogMessage}</span>
                </div>
                {justSavedPost && (
                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => setReadingPost(justSavedPost)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer shadow-xs transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview Article</span>
                    </button>
                    <Link
                      to="/blog"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-xs cursor-pointer shadow-xs transition-colors"
                    >
                      <span>Open Public Blog</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </form>
        </div>

        {/* Existing Articles Table / List */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#071A2F]">
                All Published Blogs in Firebase ({blogsList.length})
              </h3>
              <p className="text-xs text-slate-500">
                All articles are safely stored in the Google Firebase Cloud database.
              </p>
            </div>

            {/* Seamless React Router link that navigates inside SPA without 404 */}
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0070F3] hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-sm shadow-blue-500/20 cursor-pointer w-fit"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>View Public Blog Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100 mt-4">
            {blogsList.map((post) => {
              const isNewlyCreated = post.id === newlyCreatedId;
              return (
                <div
                  key={post.id}
                  className={`py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all rounded-2xl p-2 ${
                    isNewlyCreated ? 'bg-emerald-50/70 border border-emerald-200' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-16 h-12 object-cover rounded-xl bg-slate-100 shrink-0 border border-slate-200"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0070F3] bg-blue-50 px-2 py-0.5 rounded-full">
                          {post.category}
                        </span>
                        {isNewlyCreated && (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Check className="w-3 h-3" /> Just Saved
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-[#071A2F] mt-1 leading-snug">
                        {post.title}
                      </h4>
                      <span className="text-[11px] text-slate-400">
                        {new Date(post.createdAt).toLocaleDateString()} &bull; {post.readingTime}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    {/* Instant Preview in Reader Modal */}
                    <button
                      type="button"
                      onClick={() => setReadingPost(post)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-xs font-bold text-[#0070F3] transition-colors cursor-pointer"
                      title="Preview Article"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </button>

                    {/* Direct Public Article Page Link */}
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-xs font-bold text-emerald-700 transition-colors cursor-pointer"
                      title="View Live Article"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleEditBlog(post)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    {confirmDeleteBlogId === post.id ? (
                      <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-2 py-1 rounded-xl">
                        <span className="text-[11px] font-bold text-rose-700">Delete?</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteBlog(post.id)}
                          className="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteBlogId(null)}
                          className="px-2 py-0.5 rounded-lg bg-slate-200 text-slate-700 text-[11px] cursor-pointer"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteBlogId(post.id)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete Post"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Success Confirmation Modal */}
        {showSuccessModal && justSavedPost && (
          <div className="fixed inset-0 z-50 bg-[#071A2F]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-5 text-center relative animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-inner border border-emerald-100">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Live on Website
                </span>
                <h3 className="text-xl font-black text-[#071A2F] mt-2.5 leading-snug">
                  Blog Post Saved to Firebase!
                </h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2 font-medium">
                  "{justSavedPost.title}"
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center gap-3 text-xs text-slate-500 font-medium">
                <span>{justSavedPost.category}</span>
                <span>&bull;</span>
                <span>{justSavedPost.readingTime}</span>
                <span>&bull;</span>
                <span className="text-emerald-600 font-bold">Status: Published</span>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowSuccessModal(false);
                    navigate('/blog');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-white bg-[#0070F3] hover:bg-blue-600 shadow-md shadow-blue-500/25 text-xs sm:text-sm cursor-pointer transition-all"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>View Public Blog Page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowSuccessModal(false);
                    setReadingPost(justSavedPost);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 text-xs sm:text-sm cursor-pointer transition-all"
                >
                  <Eye className="w-4 h-4 text-[#0070F3]" />
                  <span>Preview Article Here</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowSuccessModal(false)}
                  className="text-xs font-semibold text-slate-400 hover:text-slate-600 py-1.5 cursor-pointer block mx-auto"
                >
                  Close &amp; Write Another Post
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Full Article Reader Modal */}
        {readingPost && (
          <div className="fixed inset-0 z-50 bg-[#071A2F]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl relative my-auto">
              {/* Top Close Bar */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-100 p-4 px-6 flex items-center justify-between z-20">
                <span className="text-xs font-bold text-[#0070F3] uppercase tracking-wider">
                  {readingPost.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleShare(readingPost)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1.5"
                    title="Share Article"
                  >
                    <Share2 className="w-4 h-4" />
                    <span className="hidden sm:inline">{copiedShare ? 'Copied Link!' : 'Share'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReadingPost(null)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    title="Close Reader"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Article Content */}
              <div className="p-6 sm:p-10 space-y-6">
                <h1
                  className="text-2xl sm:text-3xl font-extrabold text-[#071A2F] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {readingPost.title}
                </h1>

                {/* Author & Meta */}
                <div className="flex items-center gap-3 py-3 border-y border-slate-100 text-xs text-slate-500">
                  <div className="w-9 h-9 rounded-full bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center font-bold text-sm">
                    {readingPost.author.name.charAt(0)}
                  </div>
                  <div>
                    <span className="font-bold text-[#071A2F] block">
                      {readingPost.author.name}
                    </span>
                    <span>{readingPost.author.title}</span>
                  </div>
                  <div className="ml-auto text-right">
                    <span className="block font-medium">{readingPost.readingTime}</span>
                    <span className="text-[11px] text-slate-400">
                      {new Date(readingPost.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Cover Image */}
                {readingPost.coverImage && (
                  <div className="rounded-2xl overflow-hidden aspect-video bg-slate-100 shadow-md">
                    <img
                      src={readingPost.coverImage}
                      alt={readingPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Excerpt Lead */}
                <p className="text-base text-slate-700 font-medium leading-relaxed italic border-l-4 border-[#2EA8FF] pl-4 py-1 bg-slate-50 rounded-r-xl">
                  {readingPost.excerpt}
                </p>

                {/* Full Article Body */}
                <div className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  <MarkdownRenderer content={readingPost.content} />
                </div>

                {/* Tags */}
                {readingPost.tags && readingPost.tags.length > 0 && (
                  <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-2 items-center">
                    <Tag className="w-4 h-4 text-slate-400 mr-1" />
                    {readingPost.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Modal Footer CTA */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setReadingPost(null)}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Close Reader
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const targetSlug = readingPost.slug;
                      setReadingPost(null);
                      navigate(`/blog/${targetSlug}`);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0070F3] hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
                  >
                    <span>Open Live Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    )}

    {/* TAB 3: LOGO BRANDING & BACKGROUND VIDEO MEDIA MANAGER */}
    {activeTab === 'media' && (
      <div className="space-y-8 pb-12">
        {/* SECTION 1: WEBSITE BRAND LOGO MANAGER */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold text-[#0070F3] uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Global Site Logo & Identity</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#071A2F]">
                Official Brand Logo Management
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Upload your brand logo here to update it across the entire website (<strong>Navbar, Footer, and Modals</strong>) in real time across all browsers and devices.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                  mediaSettings.customImages.customLogo
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-blue-50 text-blue-700 border border-blue-200'
                }`}
              >
                {mediaSettings.customImages.customLogo ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Custom Logo Active</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>Master Vector Logo Active</span>
                  </>
                )}
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Live Dual Preview Cards */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Live Logo Preview (Header &amp; Footer Appearance):
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Dark Navy Preview (Navbar & Footer theme) */}
                <div className="bg-[#071A2F] p-5 rounded-2xl border border-slate-700 flex flex-col items-center justify-center min-h-[130px] shadow-inner text-center">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider mb-2 block">
                    Dark Navy View (Navbar &amp; Footer)
                  </span>
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Custom Logo Dark View"
                      className="h-10 sm:h-12 w-auto max-w-[200px] object-contain transition-transform"
                    />
                  ) : (
                    <LogicSphereLogo variant="light" size="md" />
                  )}
                </div>

                {/* White Preview (Document / Card theme) */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col items-center justify-center min-h-[130px] text-center">
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-2 block">
                    Light Background View
                  </span>
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Custom Logo Light View"
                      className="h-10 sm:h-12 w-auto max-w-[200px] object-contain transition-transform"
                    />
                  ) : (
                    <LogicSphereLogo variant="dark" size="md" />
                  )}
                </div>
              </div>

              {selectedLogoFile && (
                <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-200 text-xs text-blue-800 flex items-center justify-between">
                  <span className="font-semibold truncate">
                    Selected: {selectedLogoFile.name} ({(selectedLogoFile.size / 1024).toFixed(1)} KB)
                  </span>
                  <span className="text-[10px] font-bold bg-blue-200/80 px-2 py-0.5 rounded-full text-blue-900 shrink-0 ml-2">
                    Ready to Save
                  </span>
                </div>
              )}
            </div>

            {/* Logo Upload & Save Actions */}
            <div className="lg:col-span-6 space-y-4">
              <input
                type="file"
                ref={logoFileInputRef}
                accept="image/png,image/svg+xml,image/webp,image/jpeg"
                onChange={handleLogoFileChange}
                className="hidden"
              />

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-[#071A2F]">
                    1. Choose a New Logo File:
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    PNG or SVG files are recommended for transparent backgrounds (Max width: 1200px).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => logoFileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#071A2F] hover:bg-[#0D2A4A] text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#2EA8FF]" />
                    <span>{logoPreview ? 'Choose Another Logo' : 'Upload Logo (PNG/SVG)'}</span>
                  </button>

                  {mediaSettings.customImages.customLogo && (
                    <button
                      type="button"
                      disabled={isSavingLogo}
                      onClick={handleResetLogo}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                      <span>Reset to Original Logo</span>
                    </button>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <button
                    type="button"
                    disabled={isSavingLogo || (!selectedLogoFile && logoPreview === mediaSettings.customImages.customLogo)}
                    onClick={handleSaveLogo}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-white bg-[#0070F3] hover:bg-blue-600 shadow-md shadow-blue-500/25 transition-all cursor-pointer text-xs sm:text-sm disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    <span>
                      {isSavingLogo
                        ? 'Saving to Firebase...'
                        : 'Save & Apply Logo Across Entire Site'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: HERO BACKGROUND VIDEO MANAGER */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold text-[#0070F3] uppercase tracking-wider mb-2">
                <Video className="w-3.5 h-3.5" />
                <span>Hero Background Video Engine</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#071A2F]">
                Website Background Video Customization
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                All updates save to Google Cloud Firebase Firestore and reflect immediately across desktop and mobile browsers.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
                <span>Background Video:</span>
                <input
                  type="checkbox"
                  checked={videoEnabled}
                  onChange={(e) => setVideoEnabled(e.target.checked)}
                  className="w-5 h-5 rounded accent-[#0070F3] cursor-pointer"
                />
                <span className={videoEnabled ? 'text-emerald-600' : 'text-slate-400'}>
                  {videoEnabled ? 'Active' : 'Disabled'}
                </span>
              </label>
            </div>
          </div>

          {/* Video Live Preview Box */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Live Video Preview:
              </span>
              <div className="relative rounded-2xl overflow-hidden aspect-video bg-black border border-slate-300 shadow-md">
                {videoPreviewSrc ? (
                  <video
                    key={videoPreviewSrc}
                    src={videoPreviewSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    style={{
                      filter: videoBlur ? `blur(${videoBlur}px)` : undefined,
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                    No Video Selected
                  </div>
                )}

                <div
                  className="absolute inset-0 pointer-events-none transition-opacity"
                  style={{
                    backgroundColor: `rgba(7, 26, 47, ${overlayOpacity})`,
                  }}
                />

                <div className="absolute inset-0 p-5 flex flex-col justify-center pointer-events-none text-white z-10">
                  <span className="text-[10px] font-mono text-[#2EA8FF] uppercase tracking-wider">
                    LOGICSPHERE SOLUTIONS
                  </span>
                  <h4 className="text-base font-extrabold text-white mt-0.5">
                    Where Strategy Meets Digital Growth.
                  </h4>
                  <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#25D366] text-white text-[10px] font-bold w-fit shadow">
                    <MessageCircle className="w-3 h-3 fill-white" />
                    <span>Send Inquiry via WhatsApp</span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 italic">
                Dark navy and blue color grading sits above the video so typography and CTAs remain crisp and accessible.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  1. Select a Curated Agency Video Preset:
                </label>
                <div className="space-y-2">
                  {PRESET_BACKGROUND_VIDEOS.map((preset) => {
                    const isSelected = videoUrlInput === preset.url && !selectedVideoFile;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPresetVideo(preset)}
                        className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                          isSelected
                            ? 'bg-blue-50/80 border-[#0070F3] ring-1 ring-[#0070F3]'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                          <Play className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-grow">
                          <div className="text-xs font-bold text-[#071A2F] flex items-center justify-between">
                            <span>{preset.label}</span>
                            {isSelected && (
                              <span className="text-[10px] font-bold text-[#0070F3] bg-blue-100 px-2 py-0.5 rounded-full">
                                Selected
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                            {preset.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    2. Or Paste Your Direct MP4 Video URL:
                  </label>
                  <input
                    type="url"
                    value={videoUrlInput.startsWith('data:') || videoUrlInput === 'cloud_chunked_video' ? '' : videoUrlInput}
                    onChange={(e) => {
                      setSelectedVideoFile(null);
                      setVideoUrlInput(e.target.value);
                      setVideoPreviewSrc(e.target.value);
                    }}
                    placeholder="https://example.com/agency-video.mp4"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-mono text-[#071A2F] focus:outline-none focus:ring-2 focus:ring-[#0070F3]"
                  />
                  <span className="text-[11px] text-slate-400 block mt-1">
                    Google Drive and Dropbox share links are automatically normalized to direct video streams.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    3. Or Upload a Video File Directly from Your Device:
                  </label>
                  <input
                    type="file"
                    ref={videoFileInputRef}
                    accept="video/mp4,video/webm"
                    onChange={handleLocalVideoUpload}
                    className="hidden"
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => videoFileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Upload className="w-4 h-4 text-[#0070F3]" />
                      <span>{selectedVideoFile ? 'Change Video File' : 'Choose Video File (MP4/WebM)'}</span>
                    </button>

                    {selectedVideoFile && (
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" />
                        <span>{selectedVideoFile.name} ({(selectedVideoFile.size / (1024 * 1024)).toFixed(1)} MB)</span>
                      </span>
                    )}
                  </div>
                </div>

                {videoUploadProgress !== null && (
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-[#0070F3]">
                      <span>Uploading Video to Google Firebase Cloud...</span>
                      <span>{videoUploadProgress}%</span>
                    </div>
                    <div className="w-full bg-blue-200/60 rounded-full h-2">
                      <div
                        className="bg-[#0070F3] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${videoUploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                    <span>Overlay Darkness:</span>
                    <span className="font-mono text-[#0070F3]">{Math.round(overlayOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.4"
                    max="0.95"
                    step="0.02"
                    value={overlayOpacity}
                    onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))}
                    className="w-full accent-[#0070F3] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                    <span>Subtle Background Blur:</span>
                    <span className="font-mono text-[#0070F3]">{videoBlur}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="4"
                    step="1"
                    value={videoBlur}
                    onChange={(e) => setVideoBlur(parseInt(e.target.value, 10))}
                    className="w-full accent-[#0070F3] cursor-pointer"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  disabled={isSavingMedia}
                  onClick={handleSaveVideoSettings}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white bg-[#0070F3] hover:bg-blue-600 shadow-lg shadow-blue-500/25 transition-all cursor-pointer text-sm disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  <span>
                    {isSavingMedia
                      ? videoUploadProgress !== null
                        ? `Uploading to Firebase (${videoUploadProgress}%)...`
                        : 'Saving to Firebase...'
                      : 'Save & Sync Video Across All Devices'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Custom Real Photographs Manager */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="pb-6 border-b border-slate-100">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Cloud Firebase Persistent Photos</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#071A2F]">
              Upload Authentic Team &amp; Office Photos to Cloud Firebase
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Uploaded images are automatically compressed, stored permanently in Firebase Cloud, and synced immediately across desktop and mobile devices.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#071A2F]">
                    Shantono Mitra (Founder & CEO Photo)
                  </h3>
                  <span className="text-[11px] text-slate-500 block">
                    Displays on About Page & Leadership Section
                  </span>
                </div>

                <span className="text-xs font-bold text-[#0070F3] bg-blue-100 px-2.5 py-1 rounded-full">
                  Executive Portrait
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden aspect-square max-w-[240px] mx-auto bg-slate-200 border-2 border-dashed border-slate-300 flex items-center justify-center">
                {mediaSettings.customImages.founderPhoto ? (
                  <img
                    src={mediaSettings.customImages.founderPhoto}
                    alt="Shantono Mitra"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="text-center p-4 text-slate-400">
                    <ImageIcon className="w-10 h-10 mx-auto mb-2 text-slate-300" />
                    <span className="text-xs font-medium block">No custom photo uploaded yet</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <input
                  type="file"
                  ref={founderFileInputRef}
                  accept="image/*"
                  onChange={handleFounderPhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => founderFileInputRef.current?.click()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#071A2F] hover:bg-[#0D2A4A] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  <span>{mediaSettings.customImages.founderPhoto ? 'Change Photo' : 'Upload Your Photo'}</span>
                </button>

                {mediaSettings.customImages.founderPhoto && (
                  <button
                    type="button"
                    onClick={async () => {
                      await setFounderPhoto(null);
                      setMediaSaveSuccess('Custom photo removed.');
                      setTimeout(() => setMediaSaveSuccess(null), 3000);
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#071A2F]">
                    Agency Workspace / Desk Photo
                  </h3>
                  <span className="text-[11px] text-slate-500 block">
                    Displays for real office transparency
                  </span>
                </div>

                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  Office Setup
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden aspect-video max-w-sm mx-auto bg-slate-200 border-2 border-dashed border-slate-300 flex items-center justify-center">
                {mediaSettings.customImages.agencyOfficePhoto ? (
                  <img
                    src={mediaSettings.customImages.agencyOfficePhoto}
                    alt="Agency Office"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-4 text-slate-400">
                    <Building className="w-10 h-10 mx-auto mb-2 text-slate-300" />
                    <span className="text-xs font-medium block">No custom workspace photo</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <input
                  type="file"
                  ref={officeFileInputRef}
                  accept="image/*"
                  onChange={handleOfficePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => officeFileInputRef.current?.click()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#071A2F] hover:bg-[#0D2A4A] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  <span>{mediaSettings.customImages.agencyOfficePhoto ? 'Change Office Photo' : 'Upload Office Photo'}</span>
                </button>

                {mediaSettings.customImages.agencyOfficePhoto && (
                  <button
                    type="button"
                    onClick={async () => {
                      await setAgencyOfficePhoto(null);
                      setMediaSaveSuccess('Workspace photo removed.');
                      setTimeout(() => setMediaSaveSuccess(null), 3000);
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    )}

      </div>
    </div>
  );
};
