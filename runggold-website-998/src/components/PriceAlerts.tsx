import * as React from 'react';
import { 
  Bell, 
  Plus, 
  Trash2, 
  TrendingDown, 
  TrendingUp, 
  X,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';

interface PriceAlert {
  id: string;
  targetPrice: number;
  type: 'buy' | 'sell';
  condition: 'above' | 'below';
  status: 'active' | 'triggered';
}

export const PriceAlertsTrigger = ({ onClick }: { onClick: () => void }) => {
  return (
    <button 
      onClick={onClick}
      className="hidden md:flex fixed bottom-6 right-6 w-14 h-14 gold-gradient rounded-full items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:scale-110 transition-transform z-50 group"
    >
      <Bell size={24} className="text-premium-red group-hover:animate-ring" />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
        <span className="w-2 h-2 bg-premium-red rounded-full animate-pulse" />
      </span>
    </button>
  );
};

export const PriceAlertsModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { user, signIn } = useAuth();
  const [alerts, setAlerts] = React.useState<PriceAlert[]>([]);
  const [targetPrice, setTargetPrice] = React.useState('');
  const [type, setType] = React.useState<'buy' | 'sell'>('buy');
  const [condition, setCondition] = React.useState<'above' | 'below'>('above');
  const [permission, setPermission] = React.useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );

  React.useEffect(() => {
    if (!user) {
      setAlerts([]);
      return;
    }

    const q = query(
      collection(db, 'users', user.uid, 'alerts'),
      where('status', '==', 'active')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const alertsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as PriceAlert[];
      setAlerts(alertsData);
    }, (error) => {
      console.error('Error listening to alerts:', error);
    });

    return () => unsubscribe();
  }, [user]);

  const handleAddAlert = async () => {
    if (!user || !targetPrice) return;
    
    // Prevent adding too many alerts to avoid spam/quota issues
    if (alerts.length >= 10) {
      alert('คุณสามารถตั้งแจ้งเตือนได้สูงสุด 10 รายการเท่านั้น');
      return;
    }
    
    try {
      await addDoc(collection(db, 'users', user.uid, 'alerts'), {
        userId: user.uid,
        targetPrice: parseFloat(targetPrice),
        type,
        condition,
        status: 'active',
        createdAt: serverTimestamp()
      });
      setTargetPrice('');
    } catch (err) {
      console.error('Error adding alert:', err);
    }
  };

  const handleDeleteAlert = async (id: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'alerts', id));
    } catch (err) {
      console.error('Error deleting alert:', err);
    }
  };

  const requestPermission = async () => {
    if (typeof Notification !== 'undefined') {
      const result = await Notification.requestPermission();
      setPermission(result);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6"
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" onClick={onClose} />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative w-full max-w-md bg-theme-bg border border-gold/20 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] transition-colors duration-500"
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-2xl font-serif font-bold gold-text-gradient mb-1">ตั้งค่าการแจ้งเตือน</h2>
              <p className="text-xs uppercase tracking-widest opacity-40 font-bold text-theme-text transition-colors">Price Alerts Configuration</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X size={24} className="text-gold" />
            </button>
          </div>

          {!user ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bell size={32} className="text-gold" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-theme-text transition-colors">เข้าสู่ระบบเพื่อใช้งาน</h3>
              <p className="opacity-40 mb-8 max-w-xs mx-auto text-theme-text transition-colors">คุณต้องเข้าสู่ระบบเพื่อตั้งค่าการแจ้งเตือนราคาทองแบบเรียลไทม์</p>
              <button 
                onClick={signIn}
                className="gold-gradient text-premium-red px-10 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all"
              >
                เข้าสู่ระบบด้วย Google
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {permission !== 'granted' && (
                <div className="bg-gold/10 border border-gold/20 p-5 rounded-3xl flex gap-4 items-start">
                  <AlertCircle size={20} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium mb-3">กรุณาอนุญาตการแจ้งเตือนในเบราว์เซอร์</p>
                    <button 
                      onClick={requestPermission}
                      className="text-xs font-bold uppercase tracking-widest text-gold hover:underline"
                    >
                      อนุญาตตอนนี้
                    </button>
                  </div>
                </div>
              )}

              <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <button 
                    onClick={() => setType('buy')}
                    className={`p-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${type === 'buy' ? 'gold-gradient text-premium-red' : 'bg-white/5 opacity-60'}`}
                  >
                    ราคารับซื้อ
                  </button>
                  <button 
                    onClick={() => setType('sell')}
                    className={`p-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${type === 'sell' ? 'gold-gradient text-premium-red' : 'bg-white/5 opacity-60'}`}
                  >
                    ราคาขายออก
                  </button>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1 relative">
                    <input 
                      type="number" 
                      value={targetPrice}
                      onChange={(e) => setTargetPrice(e.target.value)}
                      placeholder="ราคาเป้าหมาย"
                      maxLength={10}
                      max={9999999}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:border-gold outline-none transition-all placeholder:opacity-30"
                    />
                  </div>
                  <button 
                    onClick={() => setCondition(condition === 'above' ? 'below' : 'above')}
                    className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all group"
                  >
                    {condition === 'above' ? (
                      <TrendingUp size={20} className="text-green-500 group-hover:scale-110 transition-transform" />
                    ) : (
                      <TrendingDown size={20} className="text-red-500 group-hover:scale-110 transition-transform" />
                    )}
                  </button>
                </div>

                <button 
                  onClick={handleAddAlert}
                  className="w-full py-4 bg-gold rounded-2xl text-premium-red text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                >
                  <Plus size={16} /> ตั้งค่าแจ้งเตือน
                </button>
              </div>

              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                <h4 className="text-[10px] uppercase tracking-widest opacity-40 font-bold px-2">Alerts in progress ({alerts.length})</h4>
                {alerts.map(alert => (
                  <div key={alert.id} className="bg-white/5 p-5 rounded-3xl border border-white/5 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-2xl ${alert.condition === 'above' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {alert.condition === 'above' ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{alert.targetPrice.toLocaleString()} ฿</p>
                        <p className="text-[10px] opacity-40 uppercase tracking-widest">
                          {alert.type === 'buy' ? 'ราคารับซื้อ' : 'ราคาขายออก'} {alert.condition === 'above' ? 'เมื่อสูงกว่า' : 'เมื่อต่ำกว่า'}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="p-3 text-white/20 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                {alerts.length === 0 && (
                  <div className="text-center py-10 opacity-20 italic text-sm">ยังไม่มีการแจ้งเตือนที่ตั้งไว้</div>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};