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
export function ZaloIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 128 128" {...props}>
      <path fill="#0068ff" d="M116 3H12C7 3 3 7 3 12v104c0 5 4 9 9 9h104c5 0 9-4 9-9V12c0-5-4-9-9-9z"></path>
      <path fill="#fff" d="M78.5 60.3a14.2 14.2 0 0 1-1.2 5.3 13.5 13.5 0 0 1-12.5 8.8h-1.1a13.3 13.3 0 0 1-13.4-13.4V49.7h-9.8v11.3a23.1 23.1 0 0 0 23.2 23.2h1.1c12.5 0 22.8-9.8 23.2-22.3v-12H92v10.7zM49.7 49.7v11.3a13.3 13.3 0 0 1-13.4 13.4h-1.1A13.3 13.3 0 0 1 21.8 61v-11h-9.8v11.3a23.1 23.1 0 0 0 23.2 23.2h1.1c12.5 0 22.8-9.8 23.2-22.3V49.7H49.7zm56.5-9.8H96v11.3a23.1 23.1 0 0 1-23.2 23.2h-1.1a24.1 24.1 0 0 1-4.8-.6 13.5 13.5 0 0 0 10 5.3h1.1c12.5 0 22.8-9.8 23.2-22.3v-12h-9.9zm-56.5 0H39.9v10.7a14.2 14.2 0 0 0 1.2 5.3c1.3 3.4 4 6.3 7.6 7.6a14.2 14.2 0 0 0 5.3 1.2h1.1a13.3 13.3 0 0 0 13.4-13.4V39.9h-9.8z"></path>
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" {...props}>
          <circle cx="12" cy="12" r="12" fill="#1877F2"/>
          <path d="M13.198 21.5V13.4901H16.8021L17.198 9.50977H13.198V7.5C13.198 6.94772 13.6457 6.5 14.198 6.5H17.198V2.5H14.198C11.4365 2.5 9.19795 4.73858 9.19795 7.5V9.50977H7.19795L6.80206 13.4901H9.19795V21.5H13.198Z" fill="white"/>
        </svg>
    )
}
