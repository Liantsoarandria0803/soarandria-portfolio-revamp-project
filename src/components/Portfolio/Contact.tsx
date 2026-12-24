import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <section id="contact" className="section-shell border-t border-border bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Let’s discuss AI and engineering opportunities</h2>
          <p className="section-intro">I’m open to international AI/ML engineering and research engineering roles, as well as thoughtful technical collaborations.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <p className="mb-2 text-sm font-medium text-muted-foreground">Email</p>
            <a className="flex items-start gap-2 break-all text-lg font-medium text-foreground hover:text-primary" href="mailto:liantsoa@aims.ac.za">
              liantsoa@aims.ac.za <ArrowUpRight aria-hidden="true" className="mt-1 shrink-0" size={17} />
            </a>
            <div className="my-7 border-t border-border" />
            <p className="mb-4 text-sm font-medium text-muted-foreground">Professional profiles</p>
            <div className="flex flex-col items-start gap-3">
              <a className="social-link" href="https://github.com/Liantsoarandria0803" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" size={17} /> GitHub <ArrowUpRight aria-hidden="true" size={14} /></a>
              <a className="social-link" href="https://www.linkedin.com/in/liantsoa-rantoniaina-randrianasimbolarivelo-90789a314" target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" size={17} /> LinkedIn <ArrowUpRight aria-hidden="true" size={14} /></a>
            </div>
            <a className="button-secondary mt-8" href="/resume1.pdf" target="_blank" rel="noopener noreferrer">View CV <ArrowUpRight aria-hidden="true" size={15} /></a>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h3 className="mb-6 text-lg font-semibold">Send a message</h3>
            <form action="https://formspree.io/f/mzzdjgpp" method="POST" onSubmit={() => setIsSubmitting(true)} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium" htmlFor="name">Name</label>
                  <Input id="name" name="name" autoComplete="name" required />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium" htmlFor="email">Email</label>
                  <Input id="email" name="email" type="email" autoComplete="email" required />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="subject">Subject</label>
                <Input id="subject" name="subject" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="message">Message</label>
                <Textarea id="message" name="message" rows={6} required />
              </div>
              <Button className="button-primary w-full" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send message'} <Send aria-hidden="true" size={15} />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
