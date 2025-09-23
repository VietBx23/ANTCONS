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
    <svg viewBox="0 0 512 512" {...props}>
      <path fill="#0068ff" d="M362.5 0H149.5C66.9 0 0 66.9 0 149.5v213C0 445.1 66.9 512 149.5 512h213c82.6 0 149.5-66.9 149.5-149.5V149.5C512 66.9 445.1 0 362.5 0z" />
      <path fill="#fff" d="M362.5 0H149.5C66.9 0 0 66.9 0 149.5v213C0 445.1 66.9 512 149.5 512h213c82.6 0 149.5-66.9 149.5-149.5V149.5C512 66.9 445.1 0 362.5 0z" />
      <path d="M399.7 259.4c-6.5 0-12.8 1.9-18.2 5.4-5.3 3.4-9.7 8-13.1 13.5-3.3-5-7.3-9.5-12.1-13.2-4.9-3.9-10.6-5.8-17-5.8-13.4 0-24 4.8-31.9 14.3-7.9 9.5-11.8 21.6-11.8 36.3v4.7H281v-4.7c0-11.4 3.1-20.9 9.4-28.5s15.1-11.4 26.6-11.4c6.3 0 11.9 1.9 16.7 5.8 4.8 3.8 8.8 8.9 11.8 15.3 2.9 6.2 4.4 13.2 4.4 21.1v38.9h-89.6V208.2h89.6v37.6c11.1-23.7 27.6-35.6 49.6-35.6 1.9 0 3.8.2 5.7.6v58.6zM228.6 208.2h-90v150.2h90V208.2zm-45 19.3c15.8 0 28.5 12.7 28.5 28.5s-12.7 28.5-28.5 28.5-28.5-12.7-28.5-28.5 12.8-28.5 28.5-28.5zM112.6 208.2H22.9v150.2h89.7V208.2z" fill="#0068ff" />
    </svg>
  );
}


export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 512 512" {...props}>
            <path fill="#1877F2" d="M362.5 0H149.5C66.9 0 0 66.9 0 149.5v213C0 445.1 66.9 512 149.5 512h213c82.6 0 149.5-66.9 149.5-149.5V149.5C512 66.9 445.1 0 362.5 0z"/>
            <path fill="#FFF" d="M346.9 256.3h-44.4v133.5h-52.6V256.3h-25.2v-44.4h25.2v-32.1c0-23.2 11-58.3 58.3-58.3l38.2.4v41.8h-29.3c-2.1 0-5.2 1.1-5.2 5.7v38.1h34.6l-5.2 44.4z"/>
        </svg>
    )
}
