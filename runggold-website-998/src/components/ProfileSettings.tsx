import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Mail, Bell, Shield, LogOut, Loader2, Save } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface ProfileSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileSettings = ({ isOpen, onClose }: ProfileSettingsProps) => {
  const { profile, logOut, updateProfile } = useAuth();
  const [isUpdating, setIsUpdating] = React.useState(false);
  const [formData, setFormData] = React.useState({
    displayName: '',
    notificationsEnabled: false
  });

  React.useEffect(() => {
    if (profile) {
      setFormData({
        displayName: profile.displayName || '',
        notificationsEnabled: profile.notificationsEnabled
      });
    }
  }, [profile, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      await updateProfile(formData);
      onClose();
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/90 backdrop-blur-2xl" 
        onClick={onClose} 
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative w-full max-w-lg bg-theme-bg border border-gold/20 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] transition-colors duration-500"
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-2xl font-serif font-bold gold-text-gradient mb-1">ข้อมูลส่วนตัว</h2>
              <p className="text-xs uppercase tracking-widest opacity-40 font-bold text-theme-text transition-colors">User Profile & Settings</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X size={24} className="text-gold" />
            </button>
          </div>

          {!profile ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-gold" size={40} />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Profile Image & Basic Info */}
              <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/5 transition-colors">
                <div className="w-20 h-20 rounded-2xl gold-gradient p-1">
                  <div className="w-full h-full rounded-xl bg-theme-bg flex items-center justify-center overflow-hidden transition-colors">
                    <User size={40} className="text-gold opacity-50" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-theme-text transition-colors">{profile.displayName || 'No Name Set'}</h3>
                  <div className="flex items-center gap-2 opacity-40 text-xs text-theme-text transition-colors">
                    <Mail size={12} />
                    <span>{profile.email}</span>
                  </div>
                </div>
              </div>

              {/* Editable Fields */}
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 mb-3 block text-theme-text transition-colors">ชื่อที่แสดง</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gold opacity-40 group-focus-within:opacity-100 transition-opacity">
                      <User size={18} />
                    </div>
                    <input
                      type="text"
                      value={formData.displayName}
                      onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
                      className="w-full bg-theme-panel border border-theme-border rounded-2xl py-4 pl-12 pr-4 text-theme-text outline-none focus:border-gold transition-all"
                      placeholder="กรอกชื่อของคุณ"
                      maxLength={50}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                      <Bell size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-theme-text transition-colors">รับการแจ้งเตือน</p>
                      <p className="text-[10px] opacity-40 uppercase tracking-widest text-theme-text transition-colors">Push Notifications</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, notificationsEnabled: !prev.notificationsEnabled }))}
                    className={`w-14 h-8 rounded-full p-1 transition-all duration-500 ${formData.notificationsEnabled ? 'bg-gold' : 'bg-white/10'}`}
                  >
                    <motion.div 
                      animate={{ x: formData.notificationsEnabled ? 24 : 0 }}
                      className="w-6 h-6 bg-white rounded-full shadow-lg"
                    />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex-1 gold-gradient text-premium-red py-4 rounded-2xl text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  {isUpdating ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                  บันทึกการเปลี่ยนแปลง
                </button>
                <button
                  type="button"
                  onClick={logOut}
                  className="px-6 bg-white/5 text-white/40 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all flex items-center justify-center border border-white/5"
                  title="ออกจากระบบ"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-2 opacity-20 justify-center">
            <Shield size={10} />
            <span className="text-[10px] uppercase tracking-widest font-bold">ความปลอดภัยมาตรฐานสากล</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};