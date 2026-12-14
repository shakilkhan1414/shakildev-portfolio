import type { Img } from '../../content'

/** Browser-window frame (traffic lights + URL bar) around a screenshot. */
export function DeviceFrame({ image, url }: { image: Img; url?: string }) {
  const small = image.src.replace('-1280.', '-640.')
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-2 border-b border-white/5 bg-surface-2/80 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        {url && (
          <span className="ml-3 hidden truncate rounded-md bg-bg/70 px-3 py-1 font-mono text-[11px] text-muted sm:block">{url}</span>
        )}
      </div>
      <img
        src={image.src}
        srcSet={`${small} 640w, ${image.src} 1280w`}
        sizes="(min-width: 1024px) 620px, 92vw"
        width={image.w}
        height={image.h}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className="block w-full"
      />
    </figure>
  )
}
