import type { SVGProps } from "react";

export function AntconsLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M20 0L40 11.547V34.641L20 40L0 34.641V11.547L20 0Z"
        fill="currentColor"
      />
      <path
        d="M20 5.3L34.2857 13.4V26.6L20 34.7L5.71429 26.6V13.4L20 5.3Z"
        fill="#E8F0FE"
      />
      <path
        d="M12.8 25.5V15.5H15.4L20.1 22.4L24.8 15.5H27.2V25.5H24.8V17.9L20.5 24.5H19.7L15.4 17.9V25.5H12.8Z"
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
