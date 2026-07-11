'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';

const grades = ['Pre-Kindergarten', 'Kindergarten', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11'];

export default function AdmissionFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    studentName: '',
    dob: '',
    applyingGrade: '',
    parentName: '',
    relationship: '',
    phone: '',
    email: '',
    currentSchool: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section-pad bg-white" id="apply-form">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Apply Now"
          title="Start Your Application"
          description="Complete this form to begin the admission process. Our team will contact you within one business day."
          centered
        />

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-3xl p-12 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Icon name="CheckIcon" size={36} className="text-green-600" />
            </div>
            <h3 className="font-display font-bold text-2xl text-foreground mb-3">Application Received!</h3>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              Thank you for applying to Horizon EBHS School. Our admissions team will review your application and contact you at <strong>{form.email}</strong> within 1–2 business days.
            </p>
            <div className="text-sm text-muted-foreground">
              Questions? Call us at <a href="tel:+14155550192" className="text-primary font-semibold">+1 (415) 555-0192</a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="bg-card border border-border rounded-3xl p-6 lg:p-10 space-y-8"
            aria-label="Admission application form"
            noValidate
          >
            {/* Student Information */}
            <div>
              <h3 className="font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">1</span>
                Student Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="studentName" className="block text-sm font-medium text-foreground mb-1.5">Student Full Name *</label>
                  <input id="studentName" name="studentName" type="text" required value={form.studentName} onChange={handleChange} placeholder="First and Last Name" className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" />
                </div>
                <div>
                  <label htmlFor="dob" className="block text-sm font-medium text-foreground mb-1.5">Date of Birth *</label>
                  <input id="dob" name="dob" type="date" required value={form.dob} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" />
                </div>
                <div>
                  <label htmlFor="applyingGrade" className="block text-sm font-medium text-foreground mb-1.5">Applying for Grade *</label>
                  <select id="applyingGrade" name="applyingGrade" required value={form.applyingGrade} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors">
                    <option value="">Select Grade</option>
                    {grades.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="currentSchool" className="block text-sm font-medium text-foreground mb-1.5">Current School (if any)</label>
                  <input id="currentSchool" name="currentSchool" type="text" value={form.currentSchool} onChange={handleChange} placeholder="Previous / current school name" className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" />
                </div>
              </div>
            </div>

            {/* Guardian Information */}
            <div>
              <h3 className="font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">2</span>
                Guardian Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="parentName" className="block text-sm font-medium text-foreground mb-1.5">Parent / Guardian Name *</label>
                  <input id="parentName" name="parentName" type="text" required value={form.parentName} onChange={handleChange} placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" />
                </div>
                <div>
                  <label htmlFor="relationship" className="block text-sm font-medium text-foreground mb-1.5">Relationship to Student *</label>
                  <select id="relationship" name="relationship" required value={form.relationship} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors">
                    <option value="">Select relationship</option>
                    <option value="Mother">Mother</option>
                    <option value="Father">Father</option>
                    <option value="Guardian">Legal Guardian</option>
                    <option value="Grandparent">Grandparent</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone Number *</label>
                  <input id="phone" name="phone" type="tel" required value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email Address *</label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" />
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <h3 className="font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">3</span>
                Additional Information
              </h3>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Tell us about your child</label>
              <textarea id="message" name="message" rows={4} value={form.message} onChange={handleChange} placeholder="Share any relevant information about your child's strengths, interests, learning needs, or questions you have for our admissions team..." className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none" />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-accent transition-all shadow-lg hover:shadow-xl hover:scale-[1.01] text-base"
            >
              Submit Application
              <Icon name="PaperAirplaneIcon" size={18} />
            </button>

            <p className="text-xs text-center text-muted-foreground">
              Your information is kept confidential and will only be used for the admissions process. By submitting, you agree to our privacy policy.
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
}