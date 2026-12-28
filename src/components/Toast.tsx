"use client";

import { useEffect, useState } from "react";
import styles from "./Toast.module.css";

export interface ToastMessage {
  /** Changes with every message, so the same text shown twice still counts as new. */
  id: number;
  kind: "info" | "success" | "error";
  title: string;
  body?: string;
  /** Close by itself after a while. Leave it out for problems and for work in progress. */
  autoClose?: boolean;
}

interface ToastProps {
  message: ToastMessage | null;
  onClose: () => void;
}

const visibleFor = 8000;

/** A short status message below the header. */
export function Toast({ message, onClose }: ToastProps) {
  return (
    // Always in the page, because screen readers only announce changes inside an existing region.
    <div role="status" className={styles.region}>
      {message && <ToastCard key={message.id} message={message} onClose={onClose} />}
    </div>
  );
}

function ToastCard({ message, onClose }: { message: ToastMessage; onClose: () => void }) {
  /** Someone is pointing at it or has focus in it, so don't take it away. */
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!message.autoClose || held) return;
    const timer = setTimeout(onClose, visibleFor);
    return () => clearTimeout(timer);
  }, [message.autoClose, held, onClose]);

  return (
    <div
      className={`${styles.toast} ${styles[message.kind]}`}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div>
        <p className={styles.title}>{message.title}</p>
        {message.body && <p className={styles.body}>{message.body}</p>}
      </div>
      <button type="button" className={styles.close} onClick={onClose}>
        <span aria-hidden="true">×</span>
        <span className="visually-hidden">Close message</span>
      </button>
    </div>
  );
}
