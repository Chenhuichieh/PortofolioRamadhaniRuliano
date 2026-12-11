"use client";

import * as React from "react";

const DEFAULT_ROLES = [
  "UI/UX Designer",
  "Illustrator",
  "Programmer",
  "Game Developer",
];

interface TypingRolesProps {
  roles?: string[];
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseDurationMs?: number;
}

/**
 * Renders a role label prefixed with ">" and a blinking amber cursor
 * that cycles through the provided roles with a typing/deleting effect.
 */
export default function TypingRoles({
  roles = DEFAULT_ROLES,
  typingSpeedMs = 80,
  deletingSpeedMs = 45,
  pauseDurationMs = 1800,
}: TypingRolesProps) {
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [charCount, setCharCount] = React.useState(roles[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const currentRole = roles[roleIndex] ?? "";

    if (!isDeleting && charCount === currentRole.length) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseDurationMs);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && charCount === 0) {
      const timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 300);
      return () => clearTimeout(timeout);
    }

    const delay = isDeleting ? deletingSpeedMs : typingSpeedMs;
    const timeout = setTimeout(() => {
      setCharCount((prev) => prev + (isDeleting ? -1 : 1));
    }, delay);

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, roleIndex, roles, typingSpeedMs, deletingSpeedMs, pauseDurationMs]);

  const currentText = (roles[roleIndex] ?? "").slice(0, charCount);

  return (
    <span className="inline-flex items-center whitespace-nowrap">
      <span>{`> ${currentText}`}</span>
      <span
        aria-hidden="true"
        className="typing-cursor-blink ml-1.5 inline-block h-[19px] w-[2px] translate-y-[2px] bg-[#FF9D00]"
      />
    </span>
  );
}
