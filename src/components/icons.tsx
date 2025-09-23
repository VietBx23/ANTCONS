import type { SVGProps } from "react";

export function CraneIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M14 6V4a2 2 0 1 0-4 0v2" />
            <path d="M12 6h8" />
            <path d="M16 6v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V6" />
            <path d="M12 12v8" />
            <path d="M10 20h4" />
            <path d="M17 20a4 4 0 1 0-8 0" />
        </svg>
    )
}

export function ZaloIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 48 48" {...props}>
      <path d="M27.5 31.3v-5.6h5.6a2 2 0 0 0 2-2V20a2 2 0 0 0-2-2h-5.6v-5.6a2 2 0 0 0-2-2H22a2 2 0 0 0-2 2v5.6h-5.6a2 2 0 0 0-2 2v3.7a2 2 0 0 0 2 2h5.6v5.6a2 2 0 0 0 2 2h3.5a2 2 0 0 0 2-2ZM24 4C12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20S35.05 4 24 4Zm12.5 23.3c0 2.8-2.2 5-5 5h-15c-2.8 0-5-2.2-5-5v-6.6c0-2.8 2.2-5 5-5h15c2.8 0 5 2.2 5 5v6.6Z" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
            <path d="M9.19795 21.5H13.198V13.4901H16.8021L17.198 9.50977H13.198V7.5C13.198 6.94772 13.6457 6.5 14.198 6.5H17.198V2.5H14.198C11.4365 2.5 9.19795 4.73858 9.19795 7.5V9.50977H7.19795L6.80206 13.4901H9.19795V21.5Z" />
        </svg>
    )
}
