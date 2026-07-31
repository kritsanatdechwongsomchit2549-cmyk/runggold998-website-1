import * as React from 'react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  updateDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { fetchGoldPrices, ProcessedGoldPrices } from '../services/goldService';

export const useGoldPriceMonitor = () => {
  const { user } = useAuth();
  const [lastPrice, setLastPrice] = React.useState<ProcessedGoldPrices | null>(null);
  const alertsRef = React.useRef<any[]>([]);

  // Single persistent listener for alerts
  React.useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'users', user.uid, 'alerts'),
      where('status', '==', 'active')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      alertsRef.current = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    }, (error) => {
      console.error('Alerts listener error:', error);
    });

    return () => unsubscribe();
  }, [user]);

  const checkAlerts = React.useCallback(async (prices: ProcessedGoldPrices) => {
    if (!user || alertsRef.current.length === 0) return;

    for (const alert of alertsRef.current) {
      const currentPriceRaw = alert.type === 'buy' ? prices.goldBar.buy : prices.goldBar.sell;
      const currentPrice = parseFloat(currentPriceRaw.replace(/,/g, ''));

      let triggered = false;
      if (alert.condition === 'above' && currentPrice >= alert.targetPrice) {
        triggered = true;
      } else if (alert.condition === 'below' && currentPrice <= alert.targetPrice) {
        triggered = true;
      }

      if (triggered) {
        // Trigger Notification
        if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          try {
            new Notification('รุ้งโกลด์: แจ้งเตือนราคาทอง', {
              body: `ราคาทอง${alert.type === 'buy' ? 'รับซื้อ' : 'ขายออก'}ถึงเป้าหมายแล้ว! ราคาปัจจุบัน: ${currentPrice.toLocaleString()} ฿`,
              icon: 'https://picsum.photos/seed/gold-logo/100/100'
            });
          } catch (err) {
            console.error('Notification error:', err);
          }
        }

        // Update alert status
        try {
          await updateDoc(doc(db, 'users', user.uid, 'alerts', alert.id), {
            status: 'triggered',
            lastTriggeredAt: serverTimestamp()
          });
        } catch (err) {
          console.error('Error updating triggered alert:', err);
        }
      }
    }
  }, [user]);

  React.useEffect(() => {
    const updatePricesAndCheck = async () => {
      try {
        const prices = await fetchGoldPrices();
        setLastPrice(prices);
        await checkAlerts(prices);
      } catch (error) {
        console.error('Monitoring price update error:', error);
      }
    };

    const intervalId = setInterval(updatePricesAndCheck, 60000); // Every minute
    updatePricesAndCheck(); // Initial check

    return () => clearInterval(intervalId);
  }, [checkAlerts]);

  return { lastPrice };
};