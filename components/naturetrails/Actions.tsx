"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { track } from "@/lib/naturetrails/analytics";
import type { AudienceId } from "@/lib/naturetrails/types";
import s from "./naturetrails.module.css";

export type FormPreset = { audience?: AudienceId; pickup?: string; date?: string };
export const PRESET_EVENT = "trails:preset";

/** Jumps to the form with the choices already made. Still a plain link to #book without JavaScript. */
export function BookLink({ preset = {}, className, children }: { preset?: FormPreset; className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#book"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent<FormPreset>(PRESET_EVENT, { detail: preset }));
        if (preset.audience) track("trails_audience_select", { audience: preset.audience, from: "section" });
      }}
    >
      {children}
    </a>
  );
}

export function WhatsAppLink({ number, message, className, place }: { number: string; message: string; className?: string; place: string }) {
  return (
    <a
      href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("trails_whatsapp_click", { place })}
    >
      <Icon name="message" size={18} /> Ask on WhatsApp
    </a>
  );
}

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [canShare, setCanShare] = useState(false);
  const [note, setNote] = useState("");
  useEffect(() => setCanShare(typeof navigator.share === "function"), []);

  async function share() {
    track("trails_share", { method: "device" });
    try {
      await navigator.share({ title, url });
    } catch {
      // Closing the share sheet is not an error.
    }
  }

  async function copy() {
    track("trails_share", { method: "copy" });
    try {
      await navigator.clipboard.writeText(url);
      setNote("Link copied");
    } catch {
      setNote(`Copy this link: ${url}`);
    }
  }

  return (
    <div className={s.shareButtons}>
      <a
        className="btn btn-primary"
        href={`https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("trails_share", { method: "whatsapp" })}
      >
        <Icon name="message" size={18} /> Share on WhatsApp
      </a>
      <button type="button" className="btn btn-secondary" onClick={copy}>
        Copy link
      </button>
      {canShare ? (
        <button type="button" className="btn btn-secondary" onClick={share}>
          <Icon name="share" size={18} /> More
        </button>
      ) : null}
      <span role="status" className={s.shareNote}>
        {note}
      </span>
    </div>
  );
}

/** Phone only: a booking button that stays in reach between the hero and the form. */
export function StickyBook() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const targets = [document.getElementById("trails-hero"), document.getElementById("book")].filter((el) => el !== null);
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        // Past the form counts as seen: the footer needs no reminder.
        if (e.isIntersecting || (e.target.id === "book" && e.boundingClientRect.top < 0)) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShow(visible.size === 0);
    });
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);
  return (
    <div className={s.sticky} data-show={show} inert={!show}>
      <BookLink className="btn btn-star">Book your nature trail</BookLink>
    </div>
  );
}
