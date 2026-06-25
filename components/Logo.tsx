import { useState } from "react";
import { Shield, User } from "lucide-react";

/**
 * Brand logo. Uses /images/logo.png when present; if the file is missing
 * it gracefully falls back to a neon shield-and-worker icon.
 */
export default function Logo({ size = 44 }: { size?: number }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="relative grid place-items-center"
        style={{ height: size, width: size }}
      >
        <Shield
          className="absolute inset-0 h-full w-full text-neon drop-shadow-[0_0_12px_rgba(141,255,0,0.5)]"
          strokeWidth={1.75}
        />
        <User
          className="relative h-1/2 w-1/2 -translate-y-[2px] text-neon"
          strokeWidth={2}
        />
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo.png"
      alt="JNJ Fumigation Service logo"
      width={size}
      height={size}
      onError={() => setFailed(true)}
      className="rounded-full object-cover ring-1 ring-fg/10"
      style={{ height: size, width: size }}
    />
  );
}
