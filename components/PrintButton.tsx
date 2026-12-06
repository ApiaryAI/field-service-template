'use client';

/** Opens the browser's print dialog, where the visitor can also choose "Save as PDF". */
export function PrintButton({ label = 'Print or save as PDF', className = 'btn btn--ghost' }: { label?: string; className?: string }) {
  return <button type="button" className={className} onClick={() => window.print()}>{label}</button>;
}
