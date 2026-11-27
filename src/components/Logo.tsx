import Image from "next/image";

export function LogoMark({ className = "logo-mark" }: { className?: string }) {
  return <Image src="/logo.svg" alt="" width={36} height={36} draggable={false} className={className} />;
}

export function LogoLockup({ onClick, markClassName = "logo-mark", wordClassName = "" }: {
  onClick?: () => void;
  markClassName?: string;
  wordClassName?: string;
}) {
  const content = <><LogoMark className={markClassName} /><span className={`logo-wordmark ${wordClassName}`}>Zain Anwar</span></>;
  return onClick ? <button type="button" onClick={onClick} className="logo-lockup">{content}</button> : <span className="logo-lockup">{content}</span>;
}
