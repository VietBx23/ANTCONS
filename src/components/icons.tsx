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
        <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
            <path d="M22.5 12.06c0-5.8-4.7-10.5-10.5-10.5S1.5 6.26 1.5 12.06c0 5.15 3.69 9.41 8.5 10.32v-7.14h-2.5v-3.18h2.5V9.6c0-2.48 1.51-3.83 3.73-3.83 1.06 0 1.97.08 2.23.11v2.84h-1.68c-1.2 0-1.44.57-1.44 1.41v1.85h3.16l-.41 3.18h-2.75v7.14c4.81-.91 8.5-5.17 8.5-10.32Z"/>
        </svg>
    )
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
            <path d="M9.19795 21.5H13.198V13.4901H16.8021L17.198 9.50977H13.198V7.5C13.198 6.94772 13.6457 6.5 14.198 6.5H17.198V2.5H14.198C11.4365 2.5 9.19795 4.73858 9.19795 7.5V9.50977H7.19795L6.80206 13.4901H9.19795V21.5Z" />
        </svg>
    )
}


    