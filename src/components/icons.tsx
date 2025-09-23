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
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="12" fill="#0068ff" />
      <path
        fill="#fff"
        d="M17.513 14.046h-2.437v-2.02c0-.52.094-.882.28-1.085a.91.91 0 01.657-.306c.27 0 .5.03.69.09V8.65a3.67 3.67 0 00-1.07-.136c-1.29 0-2.3.43-2.95 1.288-.65 0.86-.975 1.94-.975 3.243v1.001H9.3v2.176h2.375v4.56h3.401v-4.56h1.99l.447-2.176z"
      />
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
