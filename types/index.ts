// Shared type definitions
export type PageId =
  | 'dashboard'
  | 'copilot'
  | 'financial'
  | 'sales'
  | 'customer'
  | 'supply-chain'
  | 'cyber'
  | 'competitor'
  | 'digital-twin'
  | 'automation'
  | 'crisis'
  | 'alerts'
  | 'reports'
  | 'esg'
  | 'settings';

export interface UserProfile {
  name: string;
  role: string;
  company: string;
  email: string;
  phone: string;
  avatarId: number;
}

// Alias for ProfileModal compatibility
export type ProfileData = UserProfile;

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Amir Khan',
  role: 'CEO',
  company: 'FutureShield Corp',
  email: 'amir@futureshield.ai',
  phone: '+91 98765 43210',
  avatarId: 1,
};

// AI Avatar definitions — shared between Sidebar, TopBar, and ProfileModal
export const AI_AVATARS = [
  { id: 1, bg: 'linear-gradient(135deg, #00d4ff, #7c3aed)', emoji: '👤', label: 'Cyber Blue' },
  { id: 2, bg: 'linear-gradient(135deg, #00ff88, #00d4ff)', emoji: '🧑‍💼', label: 'Green Pulse' },
  { id: 3, bg: 'linear-gradient(135deg, #ff3366, #7c3aed)', emoji: '👔', label: 'Executive Red' },
  { id: 4, bg: 'linear-gradient(135deg, #ffd700, #ff6b00)', emoji: '⚡', label: 'Gold Rush' },
  { id: 5, bg: 'linear-gradient(135deg, #a855f7, #ff3366)', emoji: '🤖', label: 'AI Purple' },
  { id: 6, bg: 'linear-gradient(135deg, #10b981, #0ea5e9)', emoji: '🌿', label: 'Nature Green' },
  { id: 7, bg: 'linear-gradient(135deg, #f97316, #ef4444)', emoji: '🔥', label: 'Flame Orange' },
  { id: 8, bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)', emoji: '💎', label: 'Indigo Crystal' },
];
