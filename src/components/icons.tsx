import type { SVGProps } from "react";

export function CraneIcon(props: SVGProps<SVGSVGElement>) {
//     return (
//         <svg
//             xmlns="http://www.w3.org/2000/svg"
//             width="24"
//             height="24"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             {...props}
//         >
//             <path d="M14 6V4a2 2 0 1 0-4 0v2" />
//             <path d="M12 6h8" />
//             <path d="M16 6v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V6" />
//             <path d="M12 12v8" />
//             <path d="M10 20h4" />
//             <path d="M17 20a4 4 0 1 0-8 0" />
//         </svg>
//     )
// }
}


export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 512 512" {...props}>
            <path fill="#1877F2" d="M362.5 0H149.5C66.9 0 0 66.9 0 149.5v213C0 445.1 66.9 512 149.5 512h213c82.6 0 149.5-66.9 149.5-149.5V149.5C512 66.9 445.1 0 362.5 0z"/>
            <path fill="#FFF" d="M346.9 256.3h-44.4v133.5h-52.6V256.3h-25.2v-44.4h25.2v-32.1c0-23.2 11-58.3 58.3-58.3l38.2.4v41.8h-29.3c-2.1 0-5.2 1.1-5.2 5.7v38.1h34.6l-5.2 44.4z"/>
        </svg>
    )
}
