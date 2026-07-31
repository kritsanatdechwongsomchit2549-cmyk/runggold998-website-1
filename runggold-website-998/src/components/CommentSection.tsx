import * as React from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  serverTimestamp,
  doc,
  deleteDoc
} from 'firebase/firestore';
import { MessageSquare, Send, Trash2, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: any;
  postId: string;
}

export const CommentSection = ({ postId }: { postId: string }) => {
  const { user, signIn } = useAuth();
  useTheme();
  const [comments, setComments] = React.useState<Comment[]>([]);
  const [newComment, setNewComment] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [lastCommentTime, setLastCommentTime] = React.useState(0);

  React.useEffect(() => {
    const q = query(
      collection(db, 'blogPosts', postId, 'comments'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const commentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Comment[];
      setComments(commentsData);
    }, (error) => {
      console.error('Error listening to comments:', error);
    });

    return () => unsubscribe();
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newComment.trim() || isSubmitting) return;

    // SPAM PREVENTION: 10 seconds cooldown
    const now = Date.now();
    if (now - lastCommentTime < 10000) {
      alert('กรุณารอ 10 วินาทีก่อนส่งความคิดเห็นถัดไป');
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'blogPosts', postId, 'comments'), {
        userId: user.uid,
        userName: user.displayName || 'Anonymous',
        userAvatar: user.photoURL,
        content: newComment.trim(),
        postId,
        createdAt: serverTimestamp()
      });
      setNewComment('');
      setLastCommentTime(now);
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'blogPosts', postId, 'comments', commentId));
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  return (
    <div className="mt-20 pt-16 border-t border-white/10">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-12 h-12 gold-gradient rounded-2xl flex items-center justify-center text-premium-red">
          <MessageSquare size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-serif font-bold text-theme-text transition-colors">ความคิดเห็น ({comments.length})</h3>
          <p className="text-xs uppercase tracking-widest opacity-40 font-bold text-theme-text transition-colors">User Feedback & Discussions</p>
        </div>
      </div>

      {!user ? (
        <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/5 text-center mb-12">
          <p className="mb-6 opacity-60 text-theme-text transition-colors">เข้าสู่ระบบเพื่อร่วมแสดงความคิดเห็น</p>
          <button 
            onClick={signIn}
            className="gold-gradient text-premium-red px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all"
          >
            เข้าสู่ระบบด้วย Google
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mb-12">
          <div className="relative group">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="แสดงความคิดเห็นของคุณที่นี่..."
              className="w-full bg-theme-panel backdrop-blur-xl border border-theme-border rounded-[2rem] p-6 pr-20 text-theme-text min-h-[120px] focus:border-gold outline-none transition-all placeholder:opacity-30"
              required
              maxLength={500}
            />
            <button
              type="submit"
              disabled={isSubmitting || !newComment.trim()}
              className="absolute bottom-4 right-4 p-4 gold-gradient text-premium-red rounded-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100"
            >
              <Send size={20} />
            </button>
          </div>
        </form>
      )}

      <div className="space-y-8">
        <AnimatePresence mode="popLayout">
          {comments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group"
            >
              <div className="flex gap-6">
                <div className="shrink-0 w-14 h-14 rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
                  {comment.userAvatar ? (
                    <img 
                      src={comment.userAvatar} 
                      alt={comment.userName} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <UserIcon size={24} className="text-gold opacity-40" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-gold">{comment.userName}</h4>
                      <p className="text-[10px] opacity-40 uppercase tracking-widest">
                        {comment.createdAt ? (
                          comment.createdAt.toDate().toLocaleDateString('th-TH', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })
                        ) : 'กำลังส่ง...'}
                      </p>
                    </div>
                    {user?.uid === comment.userId && (
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="p-2 text-white/10 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <div className="text-theme-text/80 text-lg leading-relaxed">
                    {comment.content}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {comments.length === 0 && (
          <div className="text-center py-12 opacity-20 italic text-lg">นังไม่มีความคิดเห็น มาเป็นคนแรกที่เริ่มบทสนทนา</div>
        )}
      </div>
    </div>
  );
};
