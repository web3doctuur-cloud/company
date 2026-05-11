import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { EnvelopeFill, Whatsapp, Linkedin, TelephoneFill, ArrowRight, Send } from 'react-bootstrap-icons';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const CONTACT_METHODS = [
  { icon: <EnvelopeFill />, label: 'Email', value: 'hadizahrodiah@gmail.com', href: 'mailto:hadizahrodiah@gmail.com', color: 'from-red-500 to-pink-500' },
  { icon: <Whatsapp />, label: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/message/OXFRWM6MUANGE1', color: 'from-green-500 to-emerald-500' },
  { icon: <Linkedin />, label: 'LinkedIn', value: 'Connect', href: 'https://bit.ly/4dbrkDV', color: 'from-blue-500 to-cyan-500' },
  { icon: <TelephoneFill />, label: 'Phone', value: '+234 915 514 0115', href: 'tel:+2349155140115', color: 'from-purple-500 to-indigo-500' },
];

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setIsSubmitting(true);
    setFormStatus(null);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setFormStatus({ type: 'success', message: 'Message sent successfully! We\'ll get back to you soon.' });
      form.current.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setFormStatus({ type: 'error', message: 'Failed to send message. Please try again or contact us directly.' });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setFormStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-indigo-50" aria-labelledby="contact-heading">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <span className="inline-block px-4 py-1 bg-indigo-100 rounded-full text-indigo-600 font-semibold text-sm">
            Get In Touch
          </span>
          <h2 id="contact-heading" className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Let's Talk
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Ready to start your next project? Reach out to us and let's create something amazing together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Connect With Us</h3>
              <div className="space-y-4">
                {CONTACT_METHODS.map((method, index) => (
                  <a
                    key={index}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "group flex items-center p-4 rounded-xl bg-gradient-to-r bg-opacity-10 hover:shadow-lg transition-all duration-300",
                      method.color
                    )}
                  >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl mr-4 shadow-md text-gray-700">
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 font-semibold">{method.label}</p>
                      <p className="text-gray-600 text-sm">{method.value}</p>
                    </div>
                    <ArrowRight className="text-gray-600 opacity-0 group-hover:opacity-100 transition-all duration-300" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center shadow-lg">
              <h4 className="text-xl font-bold mb-2">Response Time</h4>
              <p className="text-indigo-100 mb-4">We typically respond within 24 hours</p>
              <div className="flex justify-center gap-4 text-sm font-medium">
                <span>Mon-Fri: 9AM-6PM</span>
                <span>Sat: 10AM-4PM</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
            
            {formStatus && (
              <div className={cn(
                "mb-6 p-4 rounded-lg animate-fadeIn",
                formStatus.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              )} role="alert">
                {formStatus.message}
              </div>
            )}

            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="from_name"
                  required
                  placeholder="John Doe"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="from_email"
                  required
                  placeholder="john@example.com"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your project..."
                  className="w-full p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none resize-none"
                />
              </div>
              
              <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <>
                    Send Message <Send className="ml-2" aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}