import Image from "next/image";

type SmartSurFooterCardOptions = {
  onlyLogo?: boolean;
};

export function SmartSurFooterCard({
  className = "",
  fullWidth = false,
  options,
}: {
  className?: string;
  fullWidth?: boolean;
  options?: SmartSurFooterCardOptions;
}) {
  const onlyLogo = options?.onlyLogo ?? false;
  const containerClass = onlyLogo
    ? "bg-transparent px-0 py-0 text-white"
    : fullWidth
      ? "w-full bg-[#0b1d33] px-6 py-3 text-white"
      : "rounded-2xl bg-[#0b1d33] px-4 py-4 text-white";

  return (
    <section
      aria-label="Informacion del creador y soporte"
      className={`${containerClass} ${className}`.trim()}
    >
      <div
        className={
          fullWidth
            ? "mx-auto flex w-full max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            : onlyLogo
              ? "flex justify-center"
            : ""
        }
      >
        <div className={fullWidth ? "flex items-center gap-3" : onlyLogo ? "flex justify-center" : ""}>
          <a
            href="https://smartsur.net"
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir sitio web de SmartSur"
            className={`shrink-0 rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 ${
              onlyLogo ? "focus-visible:ring-[#5c1838]/30" : "focus-visible:ring-[#7cc9ff]/70"
            }`}
          >
            <Image
              src={onlyLogo ? "/smartsur-principal-logo.png" : "/smartsur-logo-dark-web.svg"}
              alt="SmartSur"
              width={onlyLogo ? 1300 : 120}
              height={onlyLogo ? 1300 : 76}
              className={`h-auto ${
                fullWidth ? "w-[72px] shrink-0" : onlyLogo ? "w-[100px]" : "w-[92px]"
              }`}
              unoptimized
            />
          </a>
          {onlyLogo ? null : (
            <p
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] text-[#c7b18d] ${
                fullWidth ? "mt-0" : "mt-3"
              }`}
            >
              Desarrollado por SmartSur
            </p>
          )}
        </div>
        {onlyLogo ? null : (
          <div
            className={`text-[12px] text-[#e8eef7] ${
              fullWidth
                ? "flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"
                : "mt-2 flex flex-col gap-1.5"
            }`}
          >
            <a
              href="https://smartsur.net"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#7cc9ff] hover:underline"
            >
              smartsur.net
            </a>
            <a
              href="mailto:contacto@smartsur.net"
              className="transition-colors hover:text-[#7cc9ff] hover:underline"
            >
              contacto@smartsur.net
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
