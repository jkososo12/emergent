import React, { useState } from 'react';
import { 
  MessageCircle, Mail, Phone, MapPin, 
  Send, Clock, Globe, Users, Star,
  Instagram, Twitter, Youtube, Twitch,
  CheckCircle, AlertCircle
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus({ 
        type: 'success', 
        message: 'Message sent successfully! We\'ll get back to you within 24 hours.' 
      });
      setIsSubmitting(false);
      setFormData({
        name: '', email: '', subject: '', message: '', type: 'general'
      });
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      description: 'Send us a message anytime',
      contact: 'contact@nexusteam.gg',
      color: 'nexus-primary'
    },
    {
      icon: MessageCircle,
      title: 'Discord Server',
      description: 'Join our community chat',
      contact: 'discord.gg/nexusteam',
      color: 'nexus-secondary'
    },
    {
      icon: Phone,
      title: 'WhatsApp',
      description: 'Quick support via WhatsApp',
      contact: '+62 812-3456-7890',
      color: 'nexus-accent'
    }
  ];

  const socialLinks = [
    { icon: Instagram, name: 'Instagram', handle: '@nexusteamofficial', color: 'pink-500' },
    { icon: Youtube, name: 'YouTube', handle: 'Nexus Team Gaming', color: 'red-500' },
    { icon: Twitter, name: 'Twitter', handle: '@nexusteam_gg', color: 'blue-400' },
    { icon: Twitch, name: 'Twitch', handle: 'nexusteam_live', color: 'purple-500' }
  ];

  const faqItems = [
    {
      question: 'How do I join Nexus Team?',
      answer: 'Simply fill out our recruitment form on the Recruitment page. We review all applications and will contact you within 48 hours.'
    },
    {
      question: 'What are the requirements to join?',
      answer: 'We welcome players of all skill levels! Just be active, respectful, and passionate about Roblox gaming.'
    },
    {
      question: 'Do you organize tournaments?',
      answer: 'Yes! We host weekly tournaments across various Roblox games with prizes and recognition for winners.'
    },
    {
      question: 'Is there an age limit?',
      answer: 'Members must be at least 13 years old to join our community.'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="section-title">Contact Us</h1>
          <p className="text-xl text-gray-300 mb-8">
            Get in touch with the Nexus Team - we're here to help!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card-gaming">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Send className="w-6 h-6 text-nexus-primary mr-2" />
              Send us a Message
            </h2>

            {submitStatus && (
              <div className={`p-4 rounded-lg flex items-center space-x-3 mb-6 ${
                submitStatus.type === 'success' 
                  ? 'bg-nexus-success/20 border border-nexus-success/30' 
                  : 'bg-nexus-error/20 border border-nexus-error/30'
              }`}>
                {submitStatus.type === 'success' 
                  ? <CheckCircle className="w-5 h-5 text-nexus-success" />
                  : <AlertCircle className="w-5 h-5 text-nexus-error" />
                }
                <span className={submitStatus.type === 'success' ? 'text-nexus-success' : 'text-nexus-error'}>
                  {submitStatus.message}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                    required
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                    required
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                    required
                    placeholder="Message subject"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="recruitment">Recruitment Question</option>
                    <option value="technical">Technical Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="complaint">Report Issue</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="input-gaming w-full h-32 resize-none"
                  required
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-primary w-full py-3 ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </div>
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="space-y-6">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <div key={index} className="card-gaming">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-r from-${method.color} to-nexus-secondary rounded-lg flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-1">{method.title}</h3>
                        <p className="text-gray-400 text-sm mb-2">{method.description}</p>
                        <p className="text-nexus-primary font-medium">{method.contact}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Office Hours */}
            <div className="card-gaming">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Clock className="w-5 h-5 text-nexus-secondary mr-2" />
                Support Hours
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Monday - Friday</span>
                  <span className="text-white">9:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Saturday - Sunday</span>
                  <span className="text-white">10:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Response Time</span>
                  <span className="text-nexus-primary">Within 24 hours</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="card-gaming">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Globe className="w-5 h-5 text-nexus-accent mr-2" />
                Follow Us
              </h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-nexus-dark/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-5 h-5 text-${social.color}`} />
                        <div>
                          <div className="font-medium">{social.name}</div>
                          <div className="text-sm text-gray-400">{social.handle}</div>
                        </div>
                      </div>
                      <button className="text-nexus-primary hover:text-nexus-secondary transition-colors">
                        Follow
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold font-gaming text-transparent bg-clip-text bg-gradient-to-r from-nexus-primary to-nexus-secondary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-400">Quick answers to common questions</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {faqItems.map((item, index) => (
              <div key={index} className="card-gaming">
                <h3 className="text-lg font-bold mb-3 flex items-start">
                  <Star className="w-5 h-5 text-nexus-primary mr-2 mt-0.5 flex-shrink-0" />
                  {item.question}
                </h3>
                <p className="text-gray-400 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Community Stats */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">
          <div className="card-gaming text-center">
            <Users className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-primary">1000+</div>
            <div className="text-gray-400">Community Members</div>
          </div>
          
          <div className="card-gaming text-center">
            <MessageCircle className="w-12 h-12 text-nexus-secondary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-secondary">24/7</div>
            <div className="text-gray-400">Discord Support</div>
          </div>
          
          <div className="card-gaming text-center">
            <Mail className="w-12 h-12 text-nexus-accent mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-accent">&lt; 24h</div>
            <div className="text-gray-400">Response Time</div>
          </div>
          
          <div className="card-gaming text-center">
            <Star className="w-12 h-12 text-nexus-success mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-success">4.9/5</div>
            <div className="text-gray-400">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;