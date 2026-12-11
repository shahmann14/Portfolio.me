
import { useState, type FormEvent } from "react";
import axios from "axios";
import { motion, useReducedMotion } from "motion/react";
import {
  Mail,
  MapPin,
  Send,
  MessageSquare,
  Code2,
  LoaderCircle,
} from "lucide-react";
import { Linkedin } from "lucide-brands";

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setStatus("");
    setIsSubmitting(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/contact`,
        formData,
      );

      setStatus(response.data.message);
      setIsSuccess(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact submission error:", error);

      setIsSuccess(false);

      if (axios.isAxiosError(error)) {
        setStatus(
          error.response?.data?.message ||
            "Unable to send your message. Please try again.",
        );
      } else {
        setStatus("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="glass-background scroll-mt-24 border-t px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Let's Connect<span className="text-blue-500">.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-(--muted-foreground)">
            Have a project idea, an opportunity, or just want to talk about
            technology? Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact Information */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass-panel rounded-2xl p-7">
              <div className="mb-5 inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-500">
                <MessageSquare size={27} />
              </div>

              <h3 className="text-2xl font-bold">
                Let's build something together.
              </h3>

              <p className="mt-3 leading-7 text-(--muted-foreground)">
                I'm always interested in learning, collaborating, and
                exploring new opportunities.
              </p>
            </div>

            <div className="glass-panel flex items-center gap-4 rounded-2xl p-5">
              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                <Mail size={22} />
              </div>
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-sm text-(--muted-foreground)">
                  Get in touch through the contact form.
                </p>
              </div>
            </div>

            <div className="glass-panel flex items-center gap-4 rounded-2xl p-5">
              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                <MapPin size={22} />
              </div>
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-sm text-(--muted-foreground)">
                  Gujarat, India
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="glass-panel rounded-xl p-3 text-(--muted-foreground)">
                <Code2 size={21} />
              </div>
              <div className="glass-panel rounded-xl p-3 text-(--muted-foreground)">
                <Linkedin size={21} />
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={shouldReduceMotion ? false : { opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel space-y-5 rounded-2xl p-7 sm:p-9"
          >
            <h3 className="text-2xl font-bold">Send a Message</h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-(--glass-border) bg-(--glass-bg) px-4 py-3 outline-none transition focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-(--glass-border) bg-(--glass-bg) px-4 py-3 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
                disabled={isSubmitting}
                className="w-full rounded-xl border border-(--glass-border) bg-(--glass-bg) px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={5}
                required
                disabled={isSubmitting}
                className="w-full resize-none rounded-xl border border-(--glass-border) bg-(--glass-bg) px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  Sending...
                  <LoaderCircle size={17} className="animate-spin" />
                </>
              ) : (
                <>
                  Send Message
                  <Send size={17} />
                </>
              )}
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className={`rounded-xl p-3 text-sm leading-6 ${
                  isSuccess
                    ? "bg-green-500/10 text-green-600"
                    : "bg-red-500/10 text-red-500"
                }`}
              >
                {status}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}