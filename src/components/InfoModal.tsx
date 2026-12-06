import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { InfoModalType } from '../types/links';

interface InfoModalProps {
  modal: InfoModalType;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ modal, onClose }) => {
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!modal) return null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMessage.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl surface-elevated p-6 sm:p-7 max-h-[88vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4 mb-5">
          <h2 id="info-modal-title" className="font-display text-xl font-bold text-white">
            {modal === 'about' && 'About TREAS AUTO LINKS'}
            {modal === 'contact' && 'Contact Us'}
            {modal === 'privacy' && 'Privacy Policy'}
          </h2>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-white/[0.05] text-zinc-400 hover:text-white hover:bg-white/[0.1] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {modal === 'about' && (
          <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
            <p>
              <strong className="text-white">TREAS AUTO LINKS</strong> is a social media link
              management platform built for creators, brands, and digital teams who want one
              organized workspace for every social destination.
            </p>
            <p>
              We support direct, transparent routing to YouTube, TikTok, Instagram, Facebook,
              X, Threads, Bluesky, Discord, Quora, Pinterest, and LinkedIn—helping real
              audiences reach your authentic profiles while giving you accurate click and
              impression metrics.
            </p>
            <p className="text-zinc-400">
              We strictly prohibit fake followers, artificial likes, automated subscriptions, or
              synthetic views. Every click recorded in TREAS AUTO LINKS represents real human
              navigation to your social media URLs.
            </p>
          </div>
        )}

        {modal === 'contact' && (
          <div className="space-y-4">
            {submitted ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-emerald-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Message received</p>
                  <p className="mt-1 text-emerald-200/90">
                    Thank you for reaching out. Our team will respond to {contactEmail} shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <p className="text-sm text-zinc-400">
                  Have a question about custom domains, Firebase sync, or team accounts? Send us
                  a note below.
                </p>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] rounded-xl bg-[#060609] border border-white/10 px-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-msg" className="block text-xs font-medium text-zinc-300">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full rounded-xl bg-[#060609] border border-white/10 p-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full glow-btn min-h-[46px] rounded-xl text-sm font-semibold text-white"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        )}

        {modal === 'privacy' && (
          <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
            <p>
              <strong className="text-white">Data Collection & Link Tracking:</strong> TREAS AUTO
              LINKS stores the account profile details you provide (name and email) along with
              the social media destination URLs and custom link names you create.
            </p>
            <p>
              <strong className="text-white">Click & Impression Counts:</strong> When a visitor
              clicks a generated link, we record aggregate click counts and timestamps so you can
              evaluate channel performance. We do not sell user data or inject third-party ad
              trackers during redirects.
            </p>
            <p className="text-zinc-400">
              <strong className="text-white">Authentication & Storage:</strong> In preview mode,
              session data is kept locally in your browser. When deployed with Firebase
              Authentication and Cloud Firestore, your links and credentials are governed by your
              Firebase project security rules.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
