import type { SVGProps } from "react";

export function AntconsLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="40"
      height="41"
      viewBox="0 0 40 41"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M20 0.5L40 12.047V35.141L20 40.5L0 35.141V12.047L20 0.5Z"
        fill="currentColor"
      />
      <path
        d="M20 5.8L34.2857 13.9V27.1L20 35.2L5.71429 27.1V13.9L20 5.8Z"
        fill="#E8F0FE"
      />
      <path
        d="M12.8 26V16H15.4L20.1 22.9L24.8 16H27.2V26H24.8V18.4L20.5 25H19.7L15.4 18.4V26H12.8Z"
        fill="#0A2540"
      />
    </svg>
  );
}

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
