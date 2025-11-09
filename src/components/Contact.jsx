import React, { useState, useEffect } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Smooth scroll to contact section when navigated to
  useEffect(() => {
    if (window.location.hash === '#contact') {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate form submission delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For now, we'll just show a success message
      // In a real application, you would send this data to your backend
      console.log('Form data:', formData);
      
      setSubmitStatus({
        type: 'success',
        message: 'Message sent successfully! I\'ll get back to you soon.'
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      });
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Failed to send message. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div data-aos="fade-up" className="text-center mb-16">
          <span className="text-purple-400 font-semibold">Get In Touch</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">
            Let's Work <span className="text-purple-400">Together</span>
          </h1>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Let's create something amazing together.
          </p>
        </div>

        {/* Status Message */}
        {submitStatus && (
          <div 
            className={`max-w-2xl mx-auto mb-6 p-4 rounded-lg ${
              submitStatus.type === 'success' 
                ? 'bg-green-900 border border-green-600 text-green-200' 
                : 'bg-red-900 border border-red-600 text-red-200'
            }`}
            data-aos="fade-down"
          >
            {submitStatus.message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <aside data-aos="fade-right" className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white mb-6">Start a Conversation</h2>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              I'm always interested in new opportunities and challenges. 
              Whether you have a project in mind or just want to say hello, 
              I'll get back to you as soon as possible.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-purple-600 p-3 rounded-full">
                  <span className="text-white">📧</span>
                </div>
                <div>
                  <div className="text-gray-400">Email</div>
                  <a 
                    href="mailto:sanjaykarungu4690@gmail.com" 
                    className="text-white hover:text-purple-300 transition-colors"
                  >
                    sanjaykarungu4690@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-purple-600 p-3 rounded-full">
                  <span className="text-white">📱</span>
                </div>
                <div>
                  <div className="text-gray-400">Phone</div>
                  <a 
                    href="tel:+916381317616" 
                    className="text-white hover:text-purple-300 transition-colors"
                  >
                    +91 6381317616
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-purple-600 p-3 rounded-full">
                  <span className="text-white">📍</span>
                </div>
                <div>
                  <div className="text-gray-400">Location</div>
                  <div className="text-white">372-2, GoundarNagar, Thiruppalai, Madurai, 625014</div>
                </div>
              </div>
            </div>
          </aside>

          <form data-aos="fade-left" onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-lg">
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 font-medium mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  id="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name" 
                  className="w-full px-4 py-3 text-white bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  required
                  disabled={isSubmitting}
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-gray-300 font-medium mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  id="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com" 
                  className="w-full px-4 py-3 text-white bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  required
                  disabled={isSubmitting}
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-gray-300 font-medium mb-2">Your Message</label>
                <textarea 
                  name="message" 
                  id="message" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..." 
                  rows="5"
                  className="w-full px-4 py-3 text-white bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
                  required
                  disabled={isSubmitting}
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold transition-all duration-300 ${
                  isSubmitting 
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'hover:shadow-2xl hover:shadow-purple-500/30'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </div>
                ) : (
                  'Send Message'
                )}
              </button>
              
              <div className="text-center">
                <p className="text-gray-400 text-sm">
                  Note: This is a demo form. In a real application, this would connect to a backend server.
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;