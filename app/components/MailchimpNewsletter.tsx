// app/components/MailchimpNewsletter.tsx
'use client';

import { useState, useRef } from 'react';

interface MailchimpNewsletterProps {
  title?: string;
  description?: string;
  subscriberCount?: string;
  className?: string;
}

export default function MailchimpNewsletter({ 
  title = "Stay in the Loop",
  description = "Get notified when I publish new articles. No spam, just thoughtful insights delivered to your inbox.",
  subscriberCount = "100+",
  className = ""
}: MailchimpNewsletterProps) {

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  
  // Use refs to track created elements
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Prevent double submission
    if (status === 'loading') return;
    
    setStatus('loading');
    setMessage('');

    // Clean up any existing iframe/form from previous submissions
    if (iframeRef.current && document.body.contains(iframeRef.current)) {
      document.body.removeChild(iframeRef.current);
    }
    if (formRef.current && document.body.contains(formRef.current)) {
      document.body.removeChild(formRef.current);
    }

    // Create a hidden iframe to handle the submission without redirect
    const iframe = document.createElement('iframe');
    iframe.name = 'hidden_iframe_' + Date.now(); // Unique name to avoid conflicts
    iframe.style.display = 'none';
    
    // Store in ref
    iframeRef.current = iframe;

    // Handle iframe load event (success)
    iframe.onload = () => {
      // Check if iframe still exists in DOM
      if (!document.body.contains(iframe)) return;
      
      setStatus('success');
      setMessage('Thanks for subscribing! Please check your email to confirm.');
      setEmail('');
      
      // Clean up after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
        
        // Only remove if still in DOM
        if (iframeRef.current && document.body.contains(iframeRef.current)) {
          document.body.removeChild(iframeRef.current);
          iframeRef.current = null;
        }
        if (formRef.current && document.body.contains(formRef.current)) {
          document.body.removeChild(formRef.current);
          formRef.current = null;
        }
      }, 5000);
    };

    // Handle iframe error
    iframe.onerror = () => {
      // Check if iframe still exists in DOM
      if (!document.body.contains(iframe)) return;
      
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
        
        // Only remove if still in DOM
        if (iframeRef.current && document.body.contains(iframeRef.current)) {
          document.body.removeChild(iframeRef.current);
          iframeRef.current = null;
        }
        if (formRef.current && document.body.contains(formRef.current)) {
          document.body.removeChild(formRef.current);
          formRef.current = null;
        }
      }, 3000);
    };

    document.body.appendChild(iframe);

    // Create and submit the form to the iframe
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = 'https://gmail.us11.list-manage.com/subscribe/post?u=3b2d22b9764534583567e2406&id=c757ff2535&f_id=007df3e0f0';
    form.target = iframe.name;
    form.style.display = 'none';
    
    // Store in ref
    formRef.current = form;

    // Add email field
    const emailInput = document.createElement('input');
    emailInput.type = 'email';
    emailInput.name = 'EMAIL';
    emailInput.value = email;
    form.appendChild(emailInput);

    // Add honeypot field
    const honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'b_3b2d22b9764534583567e2406_c757ff2535';
    honeypot.tabIndex = -1;
    honeypot.style.display = 'none';
    form.appendChild(honeypot);

    document.body.appendChild(form);
    form.submit();
  };

  return (
    <div className={`mb-16 md:mb-20 max-w-4xl mx-auto ${className}`}>
      <div className="bg-light-navy rounded-xl md:rounded-2xl border border-lightest-navy p-6 md:p-10 relative overflow-hidden">
        {/* Background blur effect */}
        <div className="absolute top-0 right-0 w-64 md:w-80 h-64 md:h-80 bg-green/10 rounded-full blur-3xl"></div>
        
        <div className="relative">
          {/* Header */}
          <div className="text-center mb-6 md:mb-8">
            <div className="flex justify-center mb-3 md:mb-4">
              <span className="px-3 py-1 text-xs font-mono bg-green-tint text-green rounded-full">
                NEWSLETTER
              </span>
            </div>
            
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-green mb-2 md:mb-3">
              {title}
            </h3>
            
            <p className="text-sm md:text-base text-slate mb-4 max-w-lg mx-auto px-4">
              {description}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-lg mx-auto px-4">
              <div className="flex-1">
                <input 
                  type="email" 
                  name="EMAIL" 
                  className="w-full px-4 md:px-6 py-3 md:py-4 bg-navy border border-lightest-navy rounded-lg text-lightest-slate placeholder-slate focus:outline-none focus:border-green transition-colors font-mono text-sm" 
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={status === 'loading' || status === 'success'}
                />
              </div>
              
              {/* Submit Button */}
              <button 
                type="submit" 
                name="subscribe" 
                disabled={status === 'loading' || status === 'success'}
                className="px-6 md:px-8 py-3 md:py-4 bg-green text-white rounded-lg font-mono text-sm hover:bg-opacity-90 transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
              >
                {status === 'loading' ? 'Subscribing...' : 
                 status === 'success' ? 'Subscribed!' : 
                 'Subscribe'}
              </button>
            </div>

            {/* Status Messages */}
            {message && (
              <div className="mt-4 text-center">
                <p className={`text-sm font-mono ${
                  status === 'success' ? 'text-green' : 
                  status === 'error' ? 'text-red-400' : ''
                }`}>
                  {message}
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}