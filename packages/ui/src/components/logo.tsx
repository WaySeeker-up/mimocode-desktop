import { ComponentProps } from "solid-js"

// 简化版 Mark 图标（用于小空间）
export const Mark = (props: { class?: string }) => {
  return (
    <svg
      data-component="logo-mark"
      classList={{ [props.class ?? ""]: !!props.class }}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#2d7fc1" />
          <stop offset="100%" stop-color="#0d2b4d" />
        </radialGradient>
        <linearGradient id="whiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="50%" stop-color="#f8fafc" />
          <stop offset="100%" stop-color="#cbd5e1" />
        </linearGradient>
        <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff9e59" />
          <stop offset="50%" stop-color="#ff6700" />
          <stop offset="100%" stop-color="#d94f00" />
        </linearGradient>
      </defs>
      {/* 背景 */}
      <rect width="512" height="512" rx="100" fill="url(#bgGrad)" />
      {/* 左半边白色 O */}
      <clipPath id="clipLeft">
        <rect x="0" y="0" width="256" height="512" />
      </clipPath>
      <clipPath id="clipRight">
        <rect x="256" y="0" width="256" height="512" />
      </clipPath>
      <g clip-path="url(#clipLeft)">
        <path d="M 146,85 h 220 a 16,16 0 0 1 16,16 v 300 a 16,16 0 0 1 -16,16 h -220 a 16,16 0 0 1 -16 -16 v -300 a 16,16 0 0 1 16 -16 z M 196,159 v 184 a 8,8 0 0 0 8 8 h 104 a 8,8 0 0 0 8 -8 v -184 a 8,8 0 0 0 -8 -8 h -104 a 8,8 0 0 0 -8 8 z" fill="url(#whiteGrad)" fill-rule="evenodd" />
      </g>
      <g clip-path="url(#clipRight)">
        <path d="M 146,85 h 220 a 16,16 0 0 1 16,16 v 300 a 16,16 0 0 1 -16,16 h -220 a 16,16 0 0 1 -16 -16 v -300 a 16,16 0 0 1 16 -16 z M 196,159 v 184 a 8,8 0 0 0 8 8 h 104 a 8,8 0 0 0 8 -8 v -184 a 8,8 0 0 0 -8 -8 h -104 a 8,8 0 0 0 -8 8 z" fill="url(#orangeGrad)" fill-rule="evenodd" />
      </g>
      {/* 中间分界线 */}
      <line x1="256" y1="85" x2="256" y2="417" stroke="#000" stroke-width="3" opacity="0.3" />
    </svg>
  )
}

// Splash 图标（启动页面用）
export const Splash = (props: Pick<ComponentProps<"svg">, "ref" | "class">) => {
  return (
    <svg
      ref={props.ref}
      data-component="logo-splash"
      classList={{ [props.class ?? ""]: !!props.class }}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="logoClip4">
          <rect x="16" y="12" width="480" height="480" rx="100" />
        </clipPath>
        <radialGradient id="bgGrad4" cx="50%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#2d7fc1" />
          <stop offset="100%" stop-color="#0d2b4d" />
        </radialGradient>
        <clipPath id="clipLeftHalf">
          <rect x="0" y="0" width="256" height="512" />
        </clipPath>
        <clipPath id="clipRightHalf">
          <rect x="256" y="0" width="256" height="512" />
        </clipPath>
        <linearGradient id="whiteSurfaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="50%" stop-color="#f8fafc" />
          <stop offset="100%" stop-color="#cbd5e1" />
        </linearGradient>
        <linearGradient id="whiteExtrusionGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#94a3b8" />
          <stop offset="100%" stop-color="#475569" />
        </linearGradient>
        <linearGradient id="orangeSurfaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff9e59" />
          <stop offset="50%" stop-color="#ff6700" />
          <stop offset="100%" stop-color="#d94f00" />
        </linearGradient>
        <linearGradient id="orangeExtrusionGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#c2410c" />
          <stop offset="100%" stop-color="#7c2d12" />
        </linearGradient>
        <filter id="floorShadow4" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="24" stdDeviation="16" flood-color="#000000" flood-opacity="0.6" />
        </filter>
      </defs>

      {/* 3D 阴影和厚度 */}
      <rect x="16" y="12" width="480" height="480" rx="100" fill="#000" filter="url(#floorShadow4)" />
      <rect x="16" y="24" width="480" height="480" rx="100" fill="#07192e" />
      <rect x="16" y="18" width="480" height="480" rx="100" fill="#0f345c" />

      {/* 表面层 */}
      <g clip-path="url(#logoClip4)">
        <rect x="16" y="12" width="480" height="480" rx="100" fill="url(#bgGrad4)" />
        <rect x="17" y="13" width="478" height="478" rx="99" fill="none" stroke="#63b3ed" stroke-width="2.5" opacity="0.4" />
        {/* 蓝图辅助线 */}
        <g opacity="0.18" stroke="#ffffff" stroke-width="1.5">
          <line x1="256" y1="0" x2="256" y2="512" />
          <line x1="0" y1="256" x2="512" y2="256" />
          <line x1="0" y1="0" x2="512" y2="512" />
          <line x1="512" y1="0" x2="0" y2="512" />
          <circle cx="256" cy="256" r="110" fill="none" />
          <circle cx="256" cy="256" r="180" fill="none" />
          <circle cx="256" cy="256" r="220" fill="none" />
        </g>
      </g>

      {/* 左半边白银 3D */}
      <g clip-path="url(#clipLeftHalf)">
        <path d="M 146,85 h 220 a 16,16 0 0 1 16,16 v 300 a 16,16 0 0 1 -16,16 h -220 a 16,16 0 0 1 -16 -16 v -300 a 16,16 0 0 1 16 -16 z M 196,159 v 184 a 8,8 0 0 0 8 8 h 104 a 8,8 0 0 0 8 -8 v -184 a 8,8 0 0 0 -8 -8 h -104 a 8,8 0 0 0 -8 8 z" fill="url(#whiteExtrusionGrad)" transform="translate(0, 18)" fill-rule="evenodd" />
        <path d="M 146,85 h 220 a 16,16 0 0 1 16,16 v 300 a 16,16 0 0 1 -16,16 h -220 a 16,16 0 0 1 -16 -16 v -300 a 16,16 0 0 1 16 -16 z M 196,159 v 184 a 8,8 0 0 0 8 8 h 104 a 8,8 0 0 0 8 -8 v -184 a 8,8 0 0 0 -8 -8 h -104 a 8,8 0 0 0 -8 8 z" fill="#cbd5e1" transform="translate(0, 10)" fill-rule="evenodd" />
        <path d="M 146,85 h 220 a 16,16 0 0 1 16,16 v 300 a 16,16 0 0 1 -16,16 h -220 a 16,16 0 0 1 -16 -16 v -300 a 16,16 0 0 1 16 -16 z M 196,159 v 184 a 8,8 0 0 0 8 8 h 104 a 8,8 0 0 0 8 -8 v -184 a 8,8 0 0 0 -8 -8 h -104 a 8,8 0 0 0 -8 8 z" fill="url(#whiteSurfaceGrad)" stroke="#ffffff" stroke-width="2" fill-rule="evenodd" transform="translate(0, 0)" />
      </g>

      {/* 右半边小米橙 3D */}
      <g clip-path="url(#clipRightHalf)">
        <path d="M 146,85 h 220 a 16,16 0 0 1 16,16 v 300 a 16,16 0 0 1 -16,16 h -220 a 16,16 0 0 1 -16 -16 v -300 a 16,16 0 0 1 16 -16 z M 196,159 v 184 a 8,8 0 0 0 8 8 h 104 a 8,8 0 0 0 8 -8 v -184 a 8,8 0 0 0 -8 -8 h -104 a 8,8 0 0 0 -8 8 z" fill="url(#orangeExtrusionGrad)" transform="translate(0, 18)" fill-rule="evenodd" />
        <path d="M 146,85 h 220 a 16,16 0 0 1 16,16 v 300 a 16,16 0 0 1 -16,16 h -220 a 16,16 0 0 1 -16 -16 v -300 a 16,16 0 0 1 16 -16 z M 196,159 v 184 a 8,8 0 0 0 8 8 h 104 a 8,8 0 0 0 8 -8 v -184 a 8,8 0 0 0 -8 -8 h -104 a 8,8 0 0 0 -8 8 z" fill="#ff6700" transform="translate(0, 10)" fill-rule="evenodd" />
        <path d="M 146,85 h 220 a 16,16 0 0 1 16,16 v 300 a 16,16 0 0 1 -16,16 h -220 a 16,16 0 0 1 -16 -16 v -300 a 16,16 0 0 1 16 -16 z M 196,159 v 184 a 8,8 0 0 0 8 8 h 104 a 8,8 0 0 0 8 -8 v -184 a 8,8 0 0 0 -8 -8 h -104 a 8,8 0 0 0 -8 8 z" fill="url(#orangeSurfaceGrad)" stroke="#ffa266" stroke-width="2" fill-rule="evenodd" transform="translate(0, 0)" />
      </g>

      {/* 中央拼缝 */}
      <line x1="256" y1="85" x2="256" y2="417" stroke="#000000" stroke-width="1.8" opacity="0.45" />
      <line x1="257.5" y1="85" x2="257.5" y2="417" stroke="#ffffff" stroke-width="1.2" opacity="0.5" />
    </svg>
  )
}

// Logo（带文字）
export const Logo = (props: { class?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 100"
      fill="none"
      classList={{ [props.class ?? ""]: !!props.class }}
    >
      <defs>
        <radialGradient id="bgGradSmall" cx="50%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#2d7fc1" />
          <stop offset="100%" stop-color="#0d2b4d" />
        </radialGradient>
        <linearGradient id="whiteGradSmall" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="#cbd5e1" />
        </linearGradient>
        <linearGradient id="orangeGradSmall" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff9e59" />
          <stop offset="50%" stop-color="#ff6700" />
          <stop offset="100%" stop-color="#d94f00" />
        </linearGradient>
        <clipPath id="clipLeftSmall">
          <rect x="0" y="0" width="50" height="100" />
        </clipPath>
        <clipPath id="clipRightSmall">
          <rect x="50" y="0" width="50" height="100" />
        </clipPath>
      </defs>
      {/* 图标 */}
      <rect width="100" height="100" rx="20" fill="url(#bgGradSmall)" />
      <g clip-path="url(#clipLeftSmall)">
        <path d="M 28,16 h 44 a 3,3 0 0 1 3,3 v 60 a 3,3 0 0 1 -3,3 h -44 a 3,3 0 0 1 -3 -3 v -60 a 3,3 0 0 1 3 -3 z M 38,30 v 36 a 2,2 0 0 0 2 2 h 20 a 2,2 0 0 0 2 -2 v -36 a 2,2 0 0 0 -2 -2 h -20 a 2,2 0 0 0 -2 2 z" fill="url(#whiteGradSmall)" fill-rule="evenodd" />
      </g>
      <g clip-path="url(#clipRightSmall)">
        <path d="M 28,16 h 44 a 3,3 0 0 1 3,3 v 60 a 3,3 0 0 1 -3,3 h -44 a 3,3 0 0 1 -3 -3 v -60 a 3,3 0 0 1 3 -3 z M 38,30 v 36 a 2,2 0 0 0 2 2 h 20 a 2,2 0 0 0 2 -2 v -36 a 2,2 0 0 0 -2 -2 h -20 a 2,2 0 0 0 -2 2 z" fill="url(#orangeGradSmall)" fill-rule="evenodd" />
      </g>
      <line x1="50" y1="16" x2="50" y2="84" stroke="#000" stroke-width="0.5" opacity="0.3" />
      {/* 文字 */}
      <text x="120" y="68" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="currentColor">
        MiMoCode
      </text>
    </svg>
  )
}
