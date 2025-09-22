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
