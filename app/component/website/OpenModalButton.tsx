"use client";

import { useModal } from "@/app/Contexts/ModalContext";

/**
 * Small client island that opens the global appointment modal.
 * Lets parent sections stay server components (less JS shipped).
 */
export default function OpenModalButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { openModal } = useModal();
  return (
    <button type="button" onClick={openModal} className={className}>
      {children}
    </button>
  );
}
