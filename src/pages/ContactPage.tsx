import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order Support');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      showToast('Please fill in all fields accurately.', 'error');
      return;
    }
    setSent(true);
    showToast('Message received! We reply within 24 hours.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <PageHeader
        eyebrow="SUPPORT & COLLABS"
        title="Contact Us"
        subtitle="Questions about your order, custom team engraving, or Orbit Pro? Drop us a signal."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-3">
          {[
            { icon: Mail, title: 'Email Support', value: 'support@noid.store', sub: 'Avg. response under 6 hours' },
            { icon: Phone, title: 'Studio Hotline', value: '+91 80471 00912', sub: 'Mon–Sat, 10 AM – 7 PM IST' },
            { icon: MessageSquare, title: 'Bulk & Team Orders', value: 'teams@noid.store', sub: 'Custom logos for 10+ cards' },
            { icon: MapPin, title: 'NOID Studio', value: 'Indiranagar 100ft Rd, Bengaluru', sub: 'Karnataka 560038, India' },
            { icon: Clock, title: 'Support Hours', value: 'Mon – Sat • 10:00 – 19:00 IST', sub: 'Closed Sundays & national holidays' },
          ].map(({ icon: Icon, title, value, sub }) => (
            <div key={title} className="noid-card-surface rounded-2xl p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-noid-redSoft border border-noid-red/30 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-noid-red" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-noid-muted">{title}</p>
                <p className="text-sm font-bold text-white">{value}</p>
                <p className="text-xs text-noid-secondary">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7">
          <div className="noid-card-surface rounded-3xl p-6 sm:p-8">
            {sent ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-14 h-14 text-noid-greenText mx-auto" />
                <h2 className="font-display text-2xl font-bold">Signal Received</h2>
                <p className="text-sm text-noid-secondary max-w-sm mx-auto">
                  Thanks {name}. Our support crew will write back to <span className="text-white">{email}</span> within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-heading text-xl font-bold mb-2">Send a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Full Name</label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Email Address</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Topic</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm text-white"
                  >
                    <option>Order Support</option>
                    <option>Custom Team / Bulk Order</option>
                    <option>NOID Orbit Help</option>
                    <option>Warranty / Replacement</option>
                    <option>Creator Partnerships</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold flex items-center justify-center gap-2 shadow-noid-pill transition"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
