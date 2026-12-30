import "react";

// The design drives its shapes with CSS custom properties (--n, --p), so let inline styles carry them.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
