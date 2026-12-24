export default function MapPin({ width, height, color = '#0057ff' }) {
  return (
    <svg width={width} height={height} viewBox="0 0 46 59" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_f_1494_25302)">
        <path d="M17.9746 54H27.0229" stroke="black" strokeOpacity="0.5" />
      </g>
      <path
        d="M15.5813 22.6279C15.5813 18.7377 18.735 15.5841 22.6251 15.5841C26.5153 15.5841 29.669 18.7377 29.669 22.6279C29.669 26.5181 26.5153 29.6717 22.6251 29.6717C18.735 29.6717 15.5813 26.5181 15.5813 22.6279Z"
        fill={color}
      />
      <path
        d="M32.3112 12.9443C26.8797 7.51307 18.1414 7.44617 12.7934 12.7942C7.44565 18.1422 7.51323 26.8797 12.9444 32.3111L22.7792 42.1459L32.4622 32.4629L38.7515 38.7523L22.8757 54.6281L6.75152 38.504C-2.15296 29.5992 -2.26375 15.2729 6.50405 6.5048L6.91897 6.09997C15.7183 -2.25808 29.7383 -2.01402 38.504 6.75145L38.9145 7.17351C47.2749 15.9616 47.381 29.6767 39.1555 38.3365L38.7515 38.7523L32.4622 32.4629C37.8102 27.1148 37.7427 18.3758 32.3112 12.9443Z"
        fill={color}
      />
      <defs>
        <filter
          id="filter0_f_1494_25302"
          x="13.9746"
          y="49.5"
          width="17.0488"
          height="9"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="2" result="effect1_foregroundBlur_1494_25302" />
        </filter>
      </defs>
    </svg>
  );
}
