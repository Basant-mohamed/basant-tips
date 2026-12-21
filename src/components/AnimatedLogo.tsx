import Image from "next/image";

/**
 * The white logo told as a small story: the steam rises from the cup, the lamp (the idea) is born
 * in the steam and floats up with it, then switches on, glows and sways above the cup.
 * The picture is layered three times: the cup and text, the steam only, and the lamp only.
 */
export default function AnimatedLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`animated-logo relative inline-block ${className}`}>
      <Image src="/brand/logo-white.png" alt="" width={262} height={136} priority className="logo-body block h-auto w-full" />
      <Image src="/brand/logo-white.png" alt="" width={262} height={136} priority className="logo-steam absolute inset-0 h-auto w-full" />
      <span aria-hidden="true" className="logo-lamp-glow" />
      <Image src="/brand/logo-white.png" alt="" width={262} height={136} priority className="logo-lamp absolute inset-0 h-auto w-full" />
    </span>
  );
}
