import { useRef, useState } from "react";
import { Check, Copy, Download, Mail, X } from "lucide-react";
import styles from "./MediaExtras.module.css";

const address = "press@geofroggy.com";

export function MediaInquiries() {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("Copied");
    } catch {
      setStatus("Select the email address to copy");
    }
  }

  return (
    <div className={styles.inquiries}>
      <Mail className="text-secondary shrink-0" aria-hidden="true" />
      <div>
        <h4 className="font-display font-semibold text-[#1F1F1F]">Direct Media Inquiries</h4>
        <a href={`mailto:${address}`} className="text-sm text-primary hover:underline">{address}</a>
      </div>
      <button type="button" className="ml-auto text-primary p-2" onClick={copy} aria-label="Copy press email">
        {status === "Copied" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span className={styles.tag} role="status">{status || "Ready to email"}</span>
    </div>
  );
}

export function PressKit() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className={styles.kit}>
      <button type="button" className="btn-theme gap-2 cursor-pointer" onClick={() => dialog.current?.showModal()}>
        <Download size={16} /> Request Complete Press Kit
      </button>
      <span className={styles.envelope} aria-hidden="true"><span>GF</span></span>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="press-kit-title">
        <button type="button" className="absolute right-4 top-4 p-2" aria-label="Close preview" onClick={() => dialog.current?.close()}>
          <X size={20} />
        </button>
        <span className={styles.envelope} aria-hidden="true"><span>GF</span></span>
        <h3 id="press-kit-title" className="font-display font-semibold text-2xl text-primary">GeoFroggy Press Kit</h3>
        <p className="my-4 font-prose">Email the press team to request the complete kit.</p>
        <a className="btn-theme" href={`mailto:${address}?subject=GeoFroggy%20Press%20Kit%20Request`}>Request press kit</a>
      </dialog>
    </div>
  );
}

export function Curator() {
  return (
    <span className={styles.curator} aria-hidden="true">
      <span className={styles.curatorHead}><i /><i /></span>
      <span className={styles.swatch} />
    </span>
  );
}
