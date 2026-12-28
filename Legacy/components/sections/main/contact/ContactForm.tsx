"use client";

import React, { useState, useEffect, useRef } from 'react';
import { DaInput } from '@/components/ui/input/DaInput';
import { DaTextarea } from '@/components/ui/input/DaTextarea';
import DaButton from '@/components/ui/buttons/DaButton';
import DaText from '@/components/ui/typography/DaText';
import DaLink from '@/components/ui/links/DaLink';

interface FormData {
  companyName: string;
  yourName: string;
  phoneNumber: string;
  emailAddress: string;
  projectDetails: string;
  website: string; // Honeypot field
}

type SubmissionStatus = 'idle' | 'loading' | 'success' | 'error';

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    yourName: '',
    phoneNumber: '',
    emailAddress: '',
    projectDetails: '',
    website: '',
  });

  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const isInitialMount = useRef(true);

  useEffect(() => {
    const savedData = localStorage.getItem('contact-form-data');
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData));
      } catch (error) {
        console.error('Error parsing saved form data:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    localStorage.setItem('contact-form-data', JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    let response: Response;
    try {
      response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
    } catch {
      // Network failure (offline, DNS, etc.) — handle gracefully, never throw.
      setStatus('error');
      setErrorMessage("Couldn't send your message. Please check your connection and try again.");
      return;
    }

    if (!response.ok) {
      let serverMessage = 'Something went wrong while sending your message.';
      try {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const errorData = await response.json();
          serverMessage = errorData.message || serverMessage;
        }
      } catch {
        // Ignore unparseable response bodies; fall back to the generic message.
      }
      setStatus('error');
      setErrorMessage(serverMessage);
      return;
    }

    setStatus('success');
    setFormData({
      companyName: '',
      yourName: '',
      phoneNumber: '',
      emailAddress: '',
      projectDetails: '',
      website: '',
    });
    localStorage.removeItem('contact-form-data');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot field - hidden from users */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 gap-6">
        <DaInput
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
          disabled={status === 'loading'}
        />
        <DaInput
          name="yourName"
          placeholder="Your Name"
          value={formData.yourName}
          onChange={handleChange}
          required
          disabled={status === 'loading'}
        />
        <DaInput
          type="tel"
          name="phoneNumber"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          disabled={status === 'loading'}
        />
        <DaInput
          type="email"
          name="emailAddress"
          placeholder="Email Address"
          value={formData.emailAddress}
          onChange={handleChange}
          required
          disabled={status === 'loading'}
        />
        <DaTextarea
          name="projectDetails"
          placeholder="Tell us about your project (Scope, timeline, budget, etc.)"
          rows={10}
          value={formData.projectDetails}
          onChange={handleChange}
          required
          disabled={status === 'loading'}
        />
      </div>

      <div className="pt-6 flex items-center justify-between gap-4 max-md:flex-col-reverse max-md:items-start">
        <DaButton 
          type="submit" 
          variant="solid-black" 
          disabled={status === 'loading'}
          className={status === 'loading' ? 'opacity-50 cursor-not-allowed' : ''}
        >
          {status === 'loading' ? 'Sending...' : 'Submit'}
        </DaButton>
        {status === 'success' && (
          <DaText weight='semibold' className="block !text-green-600" aria-live="polite">
            Message sent. Thank you for reaching out.
          </DaText>
        )}
        {status === 'error' && (
          <DaText variant="bodySm" align="right" className="block !text-red-600" aria-live="polite">
            {errorMessage}{' '}
            Please try again or email us directly at{' '}
            <DaLink registryKey="emails.hello" unstyled className="text-text-brand font-semibold underline" />
          </DaText>
        )}
      </div>
    </form>
  );
}
