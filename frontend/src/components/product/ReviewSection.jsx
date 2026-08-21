import React, { useState, useContext, useEffect } from 'react';
import { Star, MessageSquare } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import axiosClient from '../../api/axiosClient';

export default function ReviewSection({ productId }) {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const { data } = await axiosClient.get(`/reviews/product/${productId}`);
      setReviews(data);
    } catch (err) {
      console.error('Failed to load reviews:', err);
    }
  };

  useEffect(() => {
    if (productId) fetchReviews();
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setSubmitting(true);
    try {
      await axiosClient.post('/reviews', { productId, rating, comment });
      setComment('');
      fetchReviews();
    } catch (err) {
      console.error('Submit review error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-12 bg-white dark:bg-brand-darkSurface rounded-xl border border-slate-200 dark:border-slate-800 p-6">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
        <MessageSquare size={20} className="text-brand-orange" /> Customer Reviews ({reviews.length})
      </h3>

      {/* Write Review Box */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-8 bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <h4 className="font-semibold text-xs text-slate-700 dark:text-slate-200 uppercase mb-3">Write a Review</h4>
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-slate-500">Your Rating:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="text-amber-400 focus:outline-none"
                >
                  <Star size={18} className={star <= rating ? 'fill-amber-400' : 'text-slate-300'} />
                </button>
              ))}
            </div>
          </div>

          <textarea
            rows="3"
            placeholder="Share your experience with this product..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full bg-white dark:bg-brand-darkSurface border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue dark:text-white mb-3"
            required
          />

          <button
            type="submit"
            disabled={submitting}
            className="bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-bold px-5 py-2 rounded-lg transition"
          >
            {submitting ? 'Submitting...' : 'Post Review'}
          </button>
        </form>
      ) : (
        <p className="text-xs text-slate-500 mb-6">
          Please <a href="/login" className="text-brand-blue font-bold hover:underline">sign in</a> to leave a review.
        </p>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-xs text-slate-400 italic">No reviews yet for this product. Be the first to write one!</p>
        ) : (
          reviews.map((rev) => (
            <div key={rev.id} className="border-b border-slate-100 dark:border-slate-800 pb-4 last:border-none">
              <div className="flex items-center gap-3 mb-2">
                <img src={rev.user_avatar} alt={rev.user_name} className="w-8 h-8 rounded-full" />
                <div>
                  <h5 className="font-semibold text-xs text-slate-800 dark:text-slate-200">{rev.user_name}</h5>
                  <div className="flex items-center gap-1 text-amber-400 text-xs">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={12} className="fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{rev.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}