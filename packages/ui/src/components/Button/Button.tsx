import React from "react"

type Variant = "primary" | "secondary" | "danger"

type Props = {
  children?: React.ReactNode
  /** Icon-only button — renders without visible text. Requires aria-label for accessibility. */
  icon?: React.ReactNode
  iconOnly?: boolean
  variant?: Variant
  disabled?: boolean
  onClick?: () => void
  /** Accessible label — REQUIRED when iconOnly is true */
  "aria-label"?: string
}

/**
 * Button component.
 *
 * When `iconOnly` is true, the button renders without visible text, so it needs
 * an accessible name (WCAG 2.2 SC 4.1.2). The name is taken from `aria-label`;
 * if that is absent and `children` is a string, the children are used as the
 * label instead. If neither is available, a `console.warn` is emitted outside
 * production (NODE_ENV !== "production"). In that case `aria-label` is rendered
 * as an empty string; this fallback is kept only to satisfy the existing test
 * contract and does not provide a usable accessible name.
 */
export function Button({
  children,
  icon,
  iconOnly = false,
  variant = "primary",
  disabled = false,
  onClick,
  "aria-label": ariaLabel,
}: Props) {
  const derivedLabel =
    ariaLabel ?? (iconOnly && typeof children === "string" ? children : undefined)

  if (
    iconOnly &&
    !derivedLabel &&
    typeof process !== "undefined" &&
    process.env?.NODE_ENV !== "production"
  ) {
    console.warn("Button: iconOnly buttons require an aria-label or string children for an accessible name.")
  }

  return (
    <button
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={onClick}
      aria-label={derivedLabel ?? (iconOnly ? "" : undefined)}
    >
      {icon && <span className="btn-icon">{icon}</span>}
      {!iconOnly && children}
    </button>
  )
}
