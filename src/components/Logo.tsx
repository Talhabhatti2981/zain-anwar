type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className = "h-10 w-10" }: LogoMarkProps) {
  return (
    <img
      src="/logo.svg"
      alt=""
      width={64}
      height={64}
      draggable={false}
      className={`shrink-0 ${className}`}
    />
  );
}

type LogoLockupProps = {
  onClick?: () => void;
  markClassName?: string;
  wordClassName?: string;
};

export function LogoLockup({
  onClick,
  markClassName = "h-10 w-10",
  wordClassName = "text-lg",
}: LogoLockupProps) {
  const className = "flex items-center gap-3 group text-left";
  const content = (
    <>
      <LogoMark
        className={`${markClassName} transition-transform duration-500 group-hover:rotate-6`}
      />
      <span className={`font-editorial font-bold tracking-[0.2em] text-[#F7F3F9] ${wordClassName}`}>
        ZAIN<span className="text-[#E8A598]">.ANWAR</span>
      </span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${className} cursor-pointer`}>
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}
