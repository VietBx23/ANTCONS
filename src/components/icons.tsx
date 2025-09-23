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
             <path d="M16.5 4.8c-2.7 0-5 1.5-5.3 3.4h-3v3.3h3v9.3h3.8V11.5h2.5L18 8.1h-2.5c.2-1 1-1.8 2.2-1.8 0.1 0 0.3 0 0.4 0V2.9c-0.2 0-0.5-0.1-0.8-0.1-1.8 0-3.2 0.8-3.9 2.1V4.8zM8.3 6.3H4.7v5.2h3.5v-5.2z M6.5 2.5C2.9 2.5 0 5.4 0 9v6c0 3.6 2.9 6.5 6.5 6.5h11c3.6 0 6.5-2.9 6.5-6.5V9c0-3.6-2.9-6.5-6.5-6.5h-11zM8.3 15.3H4.7V10h3.5v5.3z m7.8-1.5c-0.6 0-1.1-0.5-1.1-1.1 0-0.6 0.5-1.1 1.1-1.1 0.6 0 1.1 0.5 1.1 1.1 0 0.6-0.5 1.1-1.1 1.1z"/>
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


    