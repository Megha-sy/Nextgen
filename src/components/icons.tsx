import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
}

export function GoogleMeetIcon(props: SVGProps<SVGSVGElement>) {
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
      <rect x="2" y="4" width="16" height="16" rx="2" fill="#00832D" stroke="none" />
      <polygon points="22,10 22,14 18,12" fill="#FFBA00" stroke="none" />
      <path d="M7 9.5L10 12l-3 2.5" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

export function ZoomIcon(props: SVGProps<SVGSVGElement>) {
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
      <path
        d="M3.74241 14.1563C3.25008 13.0801 3 11.8983 3 10.6406C3 5.30078 7.30078 1 12.6406 1C17.9805 1 22.2812 5.30078 22.2812 10.6406C22.2812 15.9805 17.9805 20.2812 12.6406 20.2812C10.9336 20.2812 9.34766 19.8398 7.96875 19.1016L3.74241 20.9885L3.74241 14.1563Z"
        fill="#2D8CFF"
        stroke="none"
      />
      <path
        d="M8.01562 7.78125H12.6094V10.0781H8.01562V7.78125Z"
        fill="#FFFFFF"
        stroke="none"
      />
      <path
        d="M13.2188 12.5156H16.5469V15.0469C16.5469 15.6016 16.1055 16.043 15.5508 16.043H14.2148C13.6602 16.043 13.2188 15.6016 13.2188 15.0469V12.5156Z"
        fill="#FFFFFF"
        stroke="none"
      />
      <path
        d="M8.01562 12.5156H12.6094V14.8125H8.01562V12.5156Z"
        fill="#FFFFFF"
        stroke="none"
      />
    </svg>
  );
}
