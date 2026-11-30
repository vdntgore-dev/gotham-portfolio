"use client";

import React, { useState, useSyncExternalStore } from "react";
import { useEditMode } from "@/context/EditModeContext";
import EditableText from "./EditableText";
import { BatEmblem, HudBrackets, SocialIcon } from "./HudElements";
import {
  Mail,
  Copy,
  Check,
  Send,
  Radio,
  ExternalLink,
} from "lucide-react";

const emptySubscribe = () => () => {};

export default function ContactSection() {
  const { data, updateData, showToast } = useEditMode();
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      showToast(`COPIED FREQUENCY: ${data.email}`, "amber");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast("CLIPBOARD UNAVAILABLE — COPY EMAIL MANUALLY", "danger");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast("ENCRYPTED SIGNAL DISPATCHED TO BATCOMPUTER INBOX", "amber");
    setTimeout(() => {
      setSent(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const mailtoHref = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(
    `Wayne Tech Comms from ${formData.name || "Visitor"}`
  )}&body=${encodeURIComponent(formData.message)}`;

  return (
    <>
      <section id="contact" className="py-24 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-2.5 mb-2">
              <Radio size={18} className="text-bat-amber" />
              <span className="font-mono text-xs text-bat-amber tracking-[0.25em] uppercase">
                {"// SECTOR_06 // SECURE COMMS"}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-wide">
              Establish Contact
            </h2>
          </div>

          <HudBrackets>
            <div className="bg-gotham-surface border border-gotham-border rounded-lg p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left: Direct Comms & Socials */}
                <div className="space-y-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    <EditableText
                      value={data.commsIntro}
                      onChange={(v) =>
                        updateData((d) => ({ ...d, commsIntro: v }))
                      }
                      as="p"
                      multiline
                      className="text-gray-400 text-sm sm:text-base leading-relaxed"
                    />

                    {/* One-Click Email Copy Box */}
                    <div className="bg-gotham-bg border border-gotham-border rounded-lg p-4 hover:border-bat-amber/40 transition-colors">
                      <div className="font-mono text-[10px] text-teal-blue tracking-widest uppercase mb-2">
                        {"// DIRECT_FREQUENCY"}
                      </div>
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Mail
                            size={16}
                            className="text-bat-amber shrink-0"
                          />
                          <EditableText
                            value={data.email}
                            onChange={(v) =>
                              updateData((d) => ({ ...d, email: v }))
                            }
                            as="span"
                            className="font-mono text-sm text-gray-200 break-all"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={copyEmail}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-bat-amber bg-bat-amber/10 border border-bat-amber/40 rounded hover:bg-bat-amber hover:text-gotham-bg transition-all cursor-pointer shrink-0"
                        >
                          {copied ? (
                            <>
                              <Check size={13} />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy size={13} />
                              Copy Email
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div>
                    <div className="font-mono text-[10px] text-gray-500 tracking-widest uppercase mb-3">
                      {"// EXTERNAL_CHANNELS"}
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {data.socialLinks.map((link, idx) => (
                        <a
                          key={`${link.name}-${idx}`}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-gotham-bg border border-gotham-border rounded-lg text-gray-300 hover:text-bat-amber hover:border-bat-amber/40 transition-all duration-200 font-mono text-xs"
                          title={link.name}
                        >
                          <SocialIcon iconName={link.iconName} size={16} />
                          <span>{link.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Minimal Encrypted Message Form */}
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 bg-gotham-bg/60 border border-gotham-border rounded-lg p-5"
                >
                  <div className="font-mono text-[10px] text-bat-amber tracking-widest uppercase mb-1">
                    {"// ENCRYPTED_TRANSMISSION_FORM"}
                  </div>

                  <div>
                    <label
                      htmlFor="comms-name"
                      className="block text-[11px] font-mono text-gray-400 mb-1.5 tracking-wider"
                    >
                      SENDER_ID / NAME
                    </label>
                    <input
                      id="comms-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((f) => ({ ...f, name: e.target.value }))
                      }
                      className="w-full bg-gotham-surface border border-gotham-border text-white rounded px-3 py-2 text-sm focus:border-bat-amber outline-none transition-colors"
                      placeholder="Lucius Fox"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="comms-email"
                      className="block text-[11px] font-mono text-gray-400 mb-1.5 tracking-wider"
                    >
                      RETURN_ADDRESS / EMAIL
                    </label>
                    <input
                      id="comms-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((f) => ({ ...f, email: e.target.value }))
                      }
                      className="w-full bg-gotham-surface border border-gotham-border text-white rounded px-3 py-2 text-sm focus:border-bat-amber outline-none transition-colors"
                      placeholder="lucius@wayne-enterprises.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="comms-message"
                      className="block text-[11px] font-mono text-gray-400 mb-1.5 tracking-wider"
                    >
                      MESSAGE_PAYLOAD
                    </label>
                    <textarea
                      id="comms-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((f) => ({ ...f, message: e.target.value }))
                      }
                      className="w-full bg-gotham-surface border border-gotham-border text-white rounded px-3 py-2 text-sm focus:border-bat-amber outline-none transition-colors resize-none"
                      placeholder="Enter encrypted message..."
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={sent}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-bat-amber text-gotham-bg font-mono font-bold text-xs tracking-wider uppercase rounded hover:shadow-[0_0_20px_rgba(245,197,24,0.35)] transition-all disabled:opacity-70 cursor-pointer"
                    >
                      {sent ? (
                        <>
                          <Check size={14} />
                          Signal Transmitted
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          Transmit Message
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-gray-400 hover:text-teal-blue transition-colors"
                    >
                      <span>Open Mail Client</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </HudBrackets>
        </div>
      </section>

      {/* Tactical Footer */}
      <footer className="border-t border-gotham-border bg-gotham-bg/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BatEmblem className="w-7 h-3.5 text-bat-amber/75" />
            <span className="font-mono text-xs text-gray-400 tracking-wider">
              © {year} {data.name.toUpperCase()} {"// WAYNE_TECH_OS"}
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-gray-500 tracking-widest">
            <span className="w-2 h-2 rounded-full bg-emerald-400/80 animate-pulse" />
            <span>BATCOMPUTER_TELEMETRY // ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>
      </footer>
    </>
  );
}
