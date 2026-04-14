import React, { useRef, useState } from "react";
import emailjs from '@emailjs/browser';
import * as Icons from 'react-bootstrap-icons';

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState(null);

  // IMPORTANT: Move these to environment variables!
  // Create a .env file and use REACT_APP_EMAILJS_SERVICE_ID, etc.
  const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_38znrfu';
  const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_7od855f';
  const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'P_2P6AfRqaD22IOwt';

  const sendEmail = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
      setFormStatus({ type: 'success', message: 'Message sent successfully! We\'ll get back to you soon.' });
      form.current.reset();
    } catch (error) {
      setFormStatus({ type: 'error', message: 'Failed to send message. Please try again or contact us directly.' });
      console.error('EmailJS Error:', error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setFormStatus(null), 5000);
    }
  };

  const contactMethods = [
    { icon: <Icons.EnvelopeFill />, label: 'Email', value: 'hadizahrodiah@gmail.com', href: 'mailto:hadizahrodiah@gmail.com', color: 'from-red-500 to-pink-500' },
    { icon: <Icons.Whatsapp />, label: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/message/OXFRWM6MUANGE1', color: 'from-green-500 to-emerald-500' },
    { icon: <Icons.Linkedin />, label: 'LinkedIn', value: 'Connect with us', href: 'https://bit.ly/4dbrkDV', color: 'from-blue-500 to-cyan-500' },
    { icon: <Icons.TelephoneFill />, label: 'Phone', value: '+234 915 514 0115', href: 'tel:+2349155140115', color: 'from-purple-500 to-indigo-500' },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-indigo-50 py-20 px-4" id="contact">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeInUp">
          <div className="inline-block px-4 py-1 bg-indigo-100 rounded-full text-indigo-600 font-semibold text-sm mb-4">
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Let's Talk
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Ready to start your next project? Reach out to us and let's create something amazing together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <div className="space-y-6 animate-fadeInLeft">
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Connect With Us</h3>
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center p-4 rounded-xl bg-gradient-to-r ${method.color} bg-opacity-10 hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                  >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl mr-4 shadow-md">
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold">{method.label}</p>
                      <p className="text-white/80 text-sm">{method.value}</p>
                    </div>
                    <Icons.ArrowRight className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
              <Icons.Clock className="text-4xl mb-3 mx-auto" />
              <h4 className="text-xl font-bold mb-2">Response Time</h4>
              <p className="text-indigo-100">We typically respond within 24 hours</p>
              <div className="mt-4 flex justify-center gap-4 text-sm">
                <span>Mon-Fri: 9AM-6PM</span>
                <span>Sat: 10AM-4PM</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fadeInRight">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
            
            {formStatus && (
              <div className={`mb-6 p-4 rounded-lg ${
                formStatus.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              } animate-fadeIn`}>
                {formStatus.message}
              </div>
            )}

            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Your Name *</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  name="from_name"
                  required
                  className="w-full p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  name="from_email"
                  required
                  className="w-full p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                <textarea
                  rows="5"
                  placeholder="Tell us about your project..."
                  name="message"
                  required
                  className="w-full p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none resize-none"
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Icons.Send className="text-sm" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;