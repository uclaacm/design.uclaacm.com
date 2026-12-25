import { useEffect, useState } from "react"
import type { BrandFile } from "../../data/styleguide"

/** A file to preview and download. The whole tile is the link. */
export function AssetTile({ label, src, dark }: BrandFile) {
    return (
        <a className="asset" href={src} download>
            <span className="frame">
                <span className="asset__preview" data-dark={dark || undefined}>
                    <img src={src} loading="lazy" alt="" />
                </span>
            </span>
            <span className="asset__label">
                <span><span className="visually-hidden">Download </span>{label}</span>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path className="asset__arrow" d="M12 4v11m-4.5-4.5L12 15l4.5-4.5" />
                    <path d="M5 20h14" />
                </svg>
            </span>
        </a>
    )
}

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

/** Black or white text, whichever contrasts more with the swatch. */
const textOn = (hex: string) => {
    const [r, g, b] = channels(hex).map((c) => {
        const s = c / 255
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#111111" : "#ffffff"
}

/** Click to copy the hex code, or both codes for a gradient. */
export function Swatch({ name, colors }: { name: string; colors: string[] }) {
    const [status, setStatus] = useState("")
    const code = colors.join(", ")

    useEffect(() => {
        if (!status) return
        const timer = setTimeout(() => setStatus(""), 1600)
        return () => clearTimeout(timer)
    }, [status])

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(code)
            setStatus("Copied")
        } catch {
            setStatus("Couldn't copy")
        }
    }

    return (
        <button
            type="button"
            className="swatch"
            style={{ background: colors.length > 1 ? `linear-gradient(90deg, ${code})` : code, color: textOn(colors[0]) }}
            onClick={copy}
        >
            <span className="swatch__name">{name}</span>
            <span>{code}</span>
            {colors.length === 1 && <span>rgb({channels(code).join(", ")})</span>}
            <span className="swatch__hint" data-shown={status ? true : undefined} role="status">{status || "Copy"}</span>
        </button>
    )
}
