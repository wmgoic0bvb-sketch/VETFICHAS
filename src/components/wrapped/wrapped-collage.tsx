"use client";

import Image from "next/image";
import { useState } from "react";
import type { WrappedPortrait } from "@/lib/wrapped-preview";
import { Paw, Sparkle } from "./wrapped-art";
import styles from "./wrapped-collage.module.css";

function Portrait({
  portrait,
  compact,
}: {
  portrait: WrappedPortrait;
  compact: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  return (
    <figure className={styles.polaroid} aria-busy={status === "loading"}>
      <div className={styles.photo}>
        {status !== "ready" && (
          <div
            className={styles.placeholder}
            role={status === "error" ? "img" : "status"}
            aria-label={
              status === "error"
                ? `Foto de ${portrait.name} no disponible`
                : `Cargando foto de ${portrait.name}`
            }
          >
            <Paw />
            <span>
              {status === "error" ? "Foto no disponible" : "Cargando…"}
            </span>
          </div>
        )}
        {status !== "error" && (
          <Image
            src={portrait.url}
            alt={`Foto de ${portrait.name}`}
            width={360}
            height={360}
            unoptimized
            loading={compact ? "eager" : "lazy"}
            decoding="async"
            className={status === "ready" ? styles.loaded : styles.loading}
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("error")}
          />
        )}
      </div>
      <figcaption>
        <Paw />
        <span>{portrait.name}</span>
        <span aria-hidden>♡</span>
      </figcaption>
    </figure>
  );
}

export function WrappedCollage({
  portraits,
  compact = false,
}: {
  portraits: WrappedPortrait[];
  compact?: boolean;
}) {
  if (portraits.length === 0)
    return (
      <div className={styles.empty}>
        <Paw />
        <p>Todavía no hay fotos de pacientes en este resumen.</p>
        <span>
          Cuando haya fotos de perfil, sus caritas tendrán un lugar acá.
        </span>
      </div>
    );
  const grid = (
    <div className={`${styles.grid} ${compact ? styles.compact : ""}`}>
      {portraits.map((portrait) => (
        <Portrait
          key={`${portrait.id}:${portrait.url}`}
          portrait={portrait}
          compact={compact}
        />
      ))}
    </div>
  );
  if (compact) return grid;
  return (
    <section className={styles.album} aria-labelledby="wrapped-album-title">
      <header className={styles.albumHeader}>
        <p>NUESTRO ÁLBUM DEL AÑO</p>
        <h2 id="wrapped-album-title">
          Cada carita,
          <br />
          <span>una historia.</span>
          <Sparkle />
        </h2>
        <p>
          Algunas de las caritas que hicieron este año inolvidable.
          <br />
          {portraits.length} fotos de perfil, tal como las guardamos en sus
          fichas.
        </p>
        <span className={styles.sticker}>EL ÁLBUM MÁS LINDO ♡</span>
      </header>
      {grid}
      <footer>Con foto o sin ella, cada paciente dejó su huella.</footer>
    </section>
  );
}
