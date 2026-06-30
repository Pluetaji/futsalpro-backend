< !DOCTYPE html >

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>FutsalElite Admin</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "surface": "#0e150f",
                      "on-tertiary-container": "#794418",
                      "error-container": "#93000a",
                      "on-secondary-fixed-variant": "#004395",
                      "background": "#0e150f",
                      "primary-fixed-dim": "#4de082",
                      "tertiary-fixed": "#ffdcc6",
                      "surface-container-low": "#161d17",
                      "surface-dim": "#0e150f",
                      "inverse-surface": "#dde5da",
                      "primary-container": "#4ade80",
                      "on-primary-container": "#005e2d",
                      "on-error-container": "#ffdad6",
                      "surface-container-highest": "#2f372f",
                      "on-secondary": "#002e6a",
                      "on-surface": "#dde5da",
                      "on-primary-fixed-variant": "#005227",
                      "inverse-on-surface": "#2b322b",
                      "error": "#ffb4ab",
                      "on-tertiary-fixed-variant": "#6c3a0f",
                      "on-background": "#dde5da",
                      "tertiary": "#ffd9c1",
                      "secondary-container": "#0566d9",
                      "on-primary": "#003919",
                      "primary": "#6bfb9a",
                      "secondary": "#adc6ff",
                      "on-primary-fixed": "#00210c",
                      "tertiary-fixed-dim": "#ffb784",
                      "on-surface-variant": "#bccabb",
                      "secondary-fixed": "#d8e2ff",
                      "outline-variant": "#3d4a3e",
                      "on-tertiary": "#4f2500",
                      "outline": "#869486",
                      "on-tertiary-fixed": "#301400",
                      "on-error": "#690005",
                      "surface-container-high": "#242c25",
                      "surface-tint": "#4de082",
                      "surface-container-lowest": "#09100a",
                      "on-secondary-container": "#e6ecff",
                      "surface-variant": "#2f372f",
                      "surface-bright": "#333b34",
                      "surface-container": "#1a211b",
                      "on-secondary-fixed": "#001a42",
                      "secondary-fixed-dim": "#adc6ff",
                      "primary-fixed": "#6dfe9c",
                      "inverse-primary": "#006d36",
                      "tertiary-container": "#ffb47f"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "unit": "4px",
                      "stack-gap-sm": "8px",
                      "stack-gap-md": "16px",
                      "stack-gap-lg": "24px",
                      "container-margin": "20px",
                      "gutter": "12px"
              },
              "fontFamily": {
                      "headline-lg-mobile": [
                              "Montserrat"
                      ],
                      "body-md": [
                              "Inter"
                      ],
                      "headline-lg": [
                              "Montserrat"
                      ],
                      "label-sm": [
                              "Inter"
                      ],
                      "headline-md": [
                              "Montserrat"
                      ],
                      "display-lg": [
                              "Montserrat"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "label-md": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "headline-lg-mobile": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-md": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "headline-lg": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "700"
                              }
                      ],
                      "label-sm": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "fontWeight": "500"
                              }
                      ],
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "fontWeight": "700"
                              }
                      ],
                      "display-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "800"
                              }
                      ],
                      "body-lg": [
                              "18px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "400"
                              }
                      ],
                      "label-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ]
              }
      },
          },
        }
      </script>
<style>
        .glass-panel {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .neon-glow {
            box-shadow: 0 0 15px rgba(107, 251, 154, 0.3);
        }
        .neon-glow-red {
            box-shadow: 0 0 15px rgba(255, 180, 171, 0.3);
        }
    </style>
</head>
<body class="bg-background text-on-background antialiased min-h-screen">
<!-- VIEW 1: Admin Login Screen (Hidden by default, can be toggled via JS if needed, showing Main App for now based on context) -->
<!-- Toggle classes to preview: remove 'hidden' here and add 'hidden' to VIEW 2 -->
<div class="hidden min-h-screen flex items-center justify-center bg-gradient-to-br from-surface to-[#0f172a] relative overflow-hidden" id="view-login">
<!-- Decorative abstract background elements -->
<div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]"></div>
<div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary-container/10 rounded-full blur-[100px]"></div>
<div class="glass-panel w-full max-w-md p-stack-gap-lg rounded-xl z-10 shadow-2xl">
<div class="text-center mb-stack-gap-lg">
<h1 class="font-display-lg text-display-lg text-primary tracking-tight mb-stack-gap-sm">FutsalElite</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Admin Portal Access</p>
</div>
<form class="space-y-stack-gap-md" onsubmit="event.preventDefault(); document.getElementById('view-login').classList.add('hidden'); document.getElementById('view-app').classList.remove('hidden');">
<div>
<label class="block font-label-md text-label-md text-on-surface mb-stack-gap-sm">Admin ID / Email</label>
<input class="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="Enter ID" type="text"/>
</div>
<div>
<label class="block font-label-md text-label-md text-on-surface mb-stack-gap-sm">Password</label>
<input class="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="••••••••" type="password"/>
</div>
<div class="pt-stack-gap-sm">
<button class="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:bg-primary-fixed transition-colors neon-glow" type="submit">
                        Secure Login
                    </button>
</div>
</form>
</div>
</div>
<!-- VIEW 2: Main Admin App Layout -->
<div class="flex min-h-screen" id="view-app">
<!-- Fixed Left Sidebar (from JSON) -->
<nav class="hidden md:flex flex-col h-full w-64 fixed left-0 top-0 bg-surface dark:bg-surface bg-surface-container-low dark:bg-surface-container-low border-r border-outline-variant shadow-sm z-50">
<!-- Brand -->
<div class="px-6 py-6 border-b border-outline-variant/30">
<h2 class="font-display-lg text-headline-lg font-black text-primary tracking-tight">FutsalElite</h2>
<p class="font-label-sm text-label-sm text-on-surface-variant mt-1 uppercase tracking-wider">Premium Management</p>
</div>
<!-- Navigation Links -->
<div class="flex-1 flex flex-col py-container-margin gap-stack-gap-sm px-4 overflow-y-auto">
<!-- Dashboard (Active) -->
<a class="flex items-center gap-stack-gap-md bg-secondary-container text-on-secondary-container rounded-lg px-4 py-3 transition-all duration-300 scale-[0.98]" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">dashboard</span>
<span class="font-label-md text-label-md">Dashboard</span>
</a>
<!-- Master Calendar -->
<a class="flex items-center gap-stack-gap-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest dark:hover:bg-surface-container-highest rounded-lg px-4 py-3 transition-all" href="#">
<span class="material-symbols-outlined">calendar_month</span>
<span class="font-label-md text-label-md">Master Calendar</span>
</a>
<!-- POS & Kasir -->
<a class="flex items-center gap-stack-gap-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest dark:hover:bg-surface-container-highest rounded-lg px-4 py-3 transition-all" href="#">
<span class="material-symbols-outlined">point_of_sale</span>
<span class="font-label-md text-label-md">POS &amp; Kasir</span>
</a>
<!-- Verifikasi DP -->
<a class="flex items-center gap-stack-gap-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest dark:hover:bg-surface-container-highest rounded-lg px-4 py-3 transition-all" href="#">
<span class="material-symbols-outlined">verified_user</span>
<span class="font-label-md text-label-md">Verifikasi DP</span>
</a>
<!-- Inventaris F&B -->
<a class="flex items-center gap-stack-gap-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest dark:hover:bg-surface-container-highest rounded-lg px-4 py-3 transition-all" href="#">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-md text-label-md">Inventaris F&amp;B</span>
</a>
<!-- Laporan -->
<a class="flex items-center gap-stack-gap-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest dark:hover:bg-surface-container-highest rounded-lg px-4 py-3 transition-all" href="#">
<span class="material-symbols-outlined">analytics</span>
<span class="font-label-md text-label-md">Laporan</span>
</a>
<!-- Pengaturan -->
<a class="flex items-center gap-stack-gap-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest dark:hover:bg-surface-container-highest rounded-lg px-4 py-3 transition-all" href="#">
<span class="material-symbols-outlined">settings</span>
<span class="font-label-md text-label-md">Pengaturan</span>
</a>
</div>
<!-- User Profile Bottom -->
<div class="p-4 border-t border-outline-variant/30 bg-surface-container-lowest">
<div class="flex items-center gap-3">
<img alt="Admin Profile Picture" class="w-10 h-10 rounded-full object-cover border border-outline-variant" data-alt="A small circular avatar placeholder showing a generic silhouette or subtle pattern in dark slate colors suitable for an admin profile." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMX554LEqWa_dekjidqdo9nvjfwDTvLNCVeYNv_ti_c8FxBuLQEYJzeOyWx1VDZcq8zjWe2jQTEXb4t4pDuNYjY8-oJAHbU7xq5yTifXzOTT62wEPJAnzgGMU9-LEtYgTd5iq8eL_1rVaixlFJD2dppZ5BvzdAEd7ktMtDPs6zphXK7n3yPp78I_wDQa243BFb3FzTNXvN3F2-6oOkrEFwR9doUvMfrjXm3Tqfbw-OWU-CJhOVW_CNjDPRrizpzX3qIVnBIOhrbDc"/>
<div>
<p class="font-label-md text-label-md text-on-surface">Kasir 1</p>
<p class="font-label-sm text-label-sm text-on-surface-variant">Active Shift</p>
</div>
</div>
</div>
</nav>
<!-- Main Content Area -->
<main class="flex-1 md:ml-64 w-full bg-[#0f172a] min-h-screen relative">
<!-- TopAppBar (from JSON) -->
<header class="fixed top-0 right-0 w-[calc(100%-16rem)] z-40 bg-surface/70 dark:bg-surface/70 backdrop-blur-xl border-b border-outline-variant/30 flex justify-between items-center h-16 px-stack-gap-lg">
<div class="flex items-center gap-stack-gap-md">
<button class="md:hidden text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-high rounded-full p-2 transition-all">
<span class="material-symbols-outlined">menu</span>
</button>
<h1 class="font-headline-md text-headline-md font-bold text-primary">Dashboard Overview</h1>
</div>
<div class="flex items-center gap-stack-gap-sm">
<button class="text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-high rounded-full p-2 transition-all relative">
<span class="material-symbols-outlined">notifications</span>
<span class="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
</button>
<button class="text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-high rounded-full p-2 transition-all">
<span class="material-symbols-outlined">account_circle</span>
</button>
</div>
</header>
<!-- Dashboard Content -->
<div class="pt-24 px-container-margin md:px-stack-gap-lg pb-stack-gap-lg max-w-[1200px] mx-auto">
<!-- Stat Cards Row -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-stack-gap-md mb-stack-gap-lg">
<!-- Stat 1 -->
<div class="glass-panel rounded-xl p-stack-gap-md">
<div class="flex justify-between items-start mb-2">
<p class="font-label-md text-label-md text-on-surface-variant">Pendapatan Hari Ini</p>
<span class="material-symbols-outlined text-primary">payments</span>
</div>
<h3 class="font-headline-lg text-headline-lg text-on-surface">Rp 2.500.000</h3>
<p class="font-label-sm text-label-sm text-primary mt-2 flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]">trending_up</span> +12% dari kemarin
                        </p>
</div>
<!-- Stat 2 -->
<div class="glass-panel rounded-xl p-stack-gap-md">
<div class="flex justify-between items-start mb-2">
<p class="font-label-md text-label-md text-on-surface-variant">Tim Bermain</p>
<span class="material-symbols-outlined text-secondary">groups</span>
</div>
<h3 class="font-headline-lg text-headline-lg text-on-surface">8</h3>
<p class="font-label-sm text-label-sm text-on-surface-variant mt-2">Sesi aktif hari ini</p>
</div>
<!-- Stat 3 -->
<div class="glass-panel rounded-xl p-stack-gap-md border border-error-container/30">
<div class="flex justify-between items-start mb-2">
<p class="font-label-md text-label-md text-on-surface-variant">Antrean Verifikasi DP</p>
<span class="material-symbols-outlined text-error">hourglass_empty</span>
</div>
<h3 class="font-headline-lg text-headline-lg text-error">2</h3>
<p class="font-label-sm text-label-sm text-on-surface-variant mt-2">Perlu tindakan segera</p>
</div>
</div>
<!-- Live Court Monitor -->
<div>
<div class="flex items-center justify-between mb-stack-gap-md">
<h2 class="font-headline-md text-headline-md text-on-surface">Live Court Monitor</h2>
<span class="flex items-center gap-2 font-label-sm text-label-sm text-primary bg-primary/10 px-3 py-1 rounded-full">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            Real-time Sync
                        </span>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-stack-gap-md">
<!-- Lapangan 1: In Use (Red Border) -->
<div class="glass-panel rounded-xl p-stack-gap-md border border-error/50 relative overflow-hidden">
<div class="absolute top-0 right-0 bg-error text-on-error font-label-sm text-label-sm px-3 py-1 rounded-bl-lg">Live</div>
<h4 class="font-headline-md text-headline-md text-on-surface mb-1">Lapangan 1</h4>
<div class="flex gap-2 mb-4">
<span class="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-2 py-1 rounded">Sintetis</span>
<span class="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-2 py-1 rounded">Indoor</span>
</div>
<div class="bg-surface-container rounded-lg p-4 text-center border border-error/20 neon-glow-red">
<p class="font-label-md text-label-md text-on-surface-variant mb-1">Tim Bermain</p>
<p class="font-headline-lg text-headline-lg-mobile text-on-surface mb-2 truncate">Tim Garuda</p>
<p class="font-display-lg text-headline-lg text-error tabular-nums tracking-wider">00:15:00</p>
<p class="font-label-sm text-label-sm text-on-surface-variant mt-1">Sisa Waktu</p>
</div>
</div>
<!-- Lapangan 2: Empty (Green Border) -->
<div class="glass-panel rounded-xl p-stack-gap-md border border-primary/50 relative">
<div class="absolute top-0 right-0 bg-primary/20 text-primary font-label-sm text-label-sm px-3 py-1 rounded-bl-lg">Tersedia</div>
<h4 class="font-headline-md text-headline-md text-on-surface mb-1">Lapangan 2</h4>
<div class="flex gap-2 mb-4">
<span class="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-2 py-1 rounded">Vinyl</span>
<span class="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-2 py-1 rounded">Indoor</span>
</div>
<div class="bg-surface-container/50 rounded-lg p-4 text-center h-[140px] flex flex-col justify-center items-center">
<p class="font-headline-md text-headline-md-mobile text-on-surface-variant mb-3">Kosong</p>
<button class="bg-primary text-on-primary font-label-md text-label-md px-6 py-2 rounded-lg hover:bg-primary-fixed transition-colors neon-glow">
                                    Manual Booking
                                </button>
</div>
</div>
<!-- Lapangan 3: Waiting (Yellow Border) -->
<div class="glass-panel rounded-xl p-stack-gap-md border border-tertiary-container/50 relative">
<div class="absolute top-0 right-0 bg-tertiary-container/20 text-tertiary-container font-label-sm text-label-sm px-3 py-1 rounded-bl-lg">Menunggu</div>
<h4 class="font-headline-md text-headline-md text-on-surface mb-1">Lapangan 3</h4>
<div class="flex gap-2 mb-4">
<span class="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-2 py-1 rounded">Sintetis</span>
<span class="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-2 py-1 rounded">Outdoor</span>
</div>
<div class="bg-surface-container/50 rounded-lg p-4 text-center h-[140px] flex flex-col justify-center items-center">
<span class="material-symbols-outlined text-tertiary-container text-[32px] mb-2">schedule</span>
<p class="font-body-md text-body-md text-on-surface text-center">
                                    Menunggu Tim<br/>
<span class="text-tertiary-container font-bold">(Jadwal 16:00)</span>
</p>
</div>
</div>
</div>
</div>
</div>
</main>
</div>
</body></html>

<!DOCTYPE html >

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>FutsalPro Admin - Calendar &amp; POS</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-container": "#e6ecff",
                        "secondary-fixed": "#d8e2ff",
                        "secondary-container": "#0566d9",
                        "secondary": "#adc6ff",
                        "on-error": "#690005",
                        "inverse-surface": "#dde5da",
                        "primary-container": "#4ade80",
                        "surface-container": "#1a211b",
                        "on-tertiary-fixed-variant": "#6c3a0f",
                        "surface-dim": "#0e150f",
                        "error": "#ffb4ab",
                        "surface-container-high": "#242c25",
                        "surface": "#0e150f",
                        "on-surface-variant": "#bccabb",
                        "error-container": "#93000a",
                        "tertiary-container": "#ffb47f",
                        "surface-variant": "#2f372f",
                        "surface-container-lowest": "#09100a",
                        "on-secondary": "#002e6a",
                        "on-primary": "#003919",
                        "inverse-primary": "#006d36",
                        "inverse-on-surface": "#2b322b",
                        "surface-container-low": "#161d17",
                        "primary-fixed": "#6dfe9c",
                        "secondary-fixed-dim": "#adc6ff",
                        "background": "#0e150f",
                        "surface-container-highest": "#2f372f",
                        "on-primary-fixed-variant": "#005227",
                        "on-tertiary-fixed": "#301400",
                        "outline-variant": "#3d4a3e",
                        "primary": "#6bfb9a",
                        "on-error-container": "#ffdad6",
                        "on-secondary-fixed-variant": "#004395",
                        "tertiary-fixed": "#ffdcc6",
                        "on-surface": "#dde5da",
                        "on-tertiary-container": "#794418",
                        "on-primary-container": "#005e2d",
                        "outline": "#869486",
                        "on-tertiary": "#4f2500",
                        "on-secondary-fixed": "#001a42",
                        "on-background": "#dde5da",
                        "surface-tint": "#4de082",
                        "surface-bright": "#333b34",
                        "primary-fixed-dim": "#4de082",
                        "on-primary-fixed": "#00210c",
                        "tertiary-fixed-dim": "#ffb784",
                        "tertiary": "#ffd9c1"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-gap-lg": "24px",
                        "gutter": "12px",
                        "stack-gap-sm": "8px",
                        "container-margin": "20px",
                        "unit": "4px",
                        "stack-gap-md": "16px"
                    },
                    "fontFamily": {
                        "display-lg": ["Montserrat"],
                        "headline-lg-mobile": ["Montserrat"],
                        "headline-lg": ["Montserrat"],
                        "label-md": ["Inter"],
                        "headline-md": ["Montserrat"],
                        "label-sm": ["Inter"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"]
                    },
                    "fontSize": {
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
                        "headline-lg-mobile": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                        "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "label-sm": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        /* Custom scrollbar for matrix grid */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        .maintenance-stripe {
            background: repeating-linear-gradient(
                45deg,
                #93000a,
                #93000a 10px,
                #690005 10px,
                #690005 20px
            );
        }
    </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen flex overflow-hidden">
<!-- SideNavBar -->
<nav class="bg-surface-container dark:bg-surface-container text-primary font-body-md text-body-md fixed left-0 top-0 h-screen w-64 border-r border-outline-variant flex flex-col h-full py-stack-gap-lg z-20">
<div class="px-container-margin mb-8 flex items-center gap-4">
<div class="w-10 h-10 rounded-full overflow-hidden border-2 border-primary shrink-0">
<img class="w-full h-full object-cover" data-alt="A close up professional headshot of an elite athlete or admin in modern athletic wear, high contrast lighting with neon green accents, dark background, premium cinematic quality." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG2JYyxNh8lTuuNQOLuZOOLcw-7VoTCB_S-QAEN_5ZzC0qkLEG7os5CLBf-eYTATY7WX1sxoekYFmpB_N-FvvpNtg7hSQ9Z7yPdZdrMx8wxiYgyHfkr2rMpnFJgoG0CjB_V35fV8LksyjGk96hUicCPaesv8x7r7GDjkV55j6Y8VFLzyRsXE22t_3NwfbXnPRU-s5zO0YaK1qIQVTPyy7sLQyEYKzsCw-8uLOMcWmyA0Ld7p92cZi5XG-Bt79cBuZYjw4OEwzKj1s"/>
</div>
<div>
<h1 class="font-display-lg text-headline-lg font-black text-primary truncate leading-none">FutsalPro</h1>
<p class="text-on-surface-variant font-label-sm text-label-sm">Elite Admin</p>
</div>
</div>
<ul class="flex-1 flex flex-col gap-2 px-4 overflow-y-auto no-scrollbar">
<li>
<a class="flex items-center gap-stack-gap-md px-container-margin py-stack-gap-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors rounded-lg" href="#">
<span class="material-symbols-outlined">dashboard</span>
                    Dashboard
                </a>
</li>
<li>
<a class="flex items-center gap-stack-gap-md px-container-margin py-stack-gap-md bg-secondary-container text-on-secondary-container rounded-lg border-l-4 border-primary scale-[0.98] duration-200" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">calendar_today</span>
                    Calendar
                </a>
</li>
<li>
<a class="flex items-center gap-stack-gap-md px-container-margin py-stack-gap-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors rounded-lg" href="#">
<span class="material-symbols-outlined">point_of_sale</span>
                    POS &amp; Kasir
                </a>
</li>
<li>
<a class="flex items-center gap-stack-gap-md px-container-margin py-stack-gap-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors rounded-lg" href="#">
<span class="material-symbols-outlined">verified_user</span>
                    Verifikasi DP
                </a>
</li>
<li>
<a class="flex items-center gap-stack-gap-md px-container-margin py-stack-gap-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors rounded-lg" href="#">
<span class="material-symbols-outlined">inventory_2</span>
                    Inventaris F&amp;B
                </a>
</li>
<li>
<a class="flex items-center gap-stack-gap-md px-container-margin py-stack-gap-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors rounded-lg" href="#">
<span class="material-symbols-outlined">assessment</span>
                    Laporan
                </a>
</li>
<li>
<a class="flex items-center gap-stack-gap-md px-container-margin py-stack-gap-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors rounded-lg" href="#">
<span class="material-symbols-outlined">settings</span>
                    Pengaturan
                </a>
</li>
</ul>
</nav>
<!-- Main Content Area -->
<main class="ml-64 flex-1 flex flex-col h-screen overflow-hidden mr-96">
<!-- TopNavBar (Embedded for context) -->
<header class="bg-surface-dim/70 backdrop-blur-xl text-primary font-body-md text-body-md sticky top-0 right-0 z-10 border-b border-outline-variant shadow-sm flex justify-between items-center px-gutter py-stack-gap-sm">
<div class="flex items-center gap-4">
<h2 class="font-headline-md text-headline-md font-bold text-on-surface">Master Calendar - <span class="text-primary">Today</span></h2>
</div>
<div class="flex items-center gap-4">
<button class="text-on-surface-variant hover:text-primary transition-colors">
<span class="material-symbols-outlined">search</span>
</button>
<button class="text-on-surface-variant hover:text-primary transition-colors relative">
<span class="material-symbols-outlined">notifications</span>
<span class="absolute top-0 right-0 w-2 h-2 bg-error rounded-full"></span>
</button>
<button class="text-on-surface-variant hover:text-primary transition-colors">
<span class="material-symbols-outlined">help_outline</span>
</button>
</div>
</header>
<!-- Calendar Matrix -->
<div class="flex-1 overflow-auto p-gutter relative">
<div class="min-w-[800px]">
<!-- Header Row -->
<div class="grid grid-cols-[80px_repeat(5,1fr)] gap-2 mb-2 sticky top-0 z-10 bg-background/90 backdrop-blur-md pb-2">
<div class="text-center text-on-surface-variant font-label-md text-label-md py-2 border-b border-outline-variant">Time</div>
<div class="text-center font-label-md text-label-md py-2 bg-surface-container rounded-t-lg border-b-2 border-primary text-on-surface">Lap 1 (A)</div>
<div class="text-center font-label-md text-label-md py-2 bg-surface-container rounded-t-lg border-b-2 border-outline-variant text-on-surface-variant">Lap 2 (A)</div>
<div class="text-center font-label-md text-label-md py-2 bg-surface-container rounded-t-lg border-b-2 border-outline-variant text-on-surface-variant">Lap 3 (B)</div>
<div class="text-center font-label-md text-label-md py-2 bg-surface-container rounded-t-lg border-b-2 border-outline-variant text-on-surface-variant">Lap 4 (B)</div>
<div class="text-center font-label-md text-label-md py-2 bg-surface-container rounded-t-lg border-b-2 border-outline-variant text-on-surface-variant">Lap 5 (V)</div>
</div>
<!-- Grid Rows -->
<!-- 08:00 -->
<div class="grid grid-cols-[80px_repeat(5,1fr)] gap-2 mb-2 group">
<div class="text-right pr-4 text-on-surface-variant font-label-md text-label-md flex items-center justify-end">08:00</div>
<div class="bg-surface-variant text-on-surface-variant rounded-lg p-3 flex flex-col justify-center border border-outline-variant opacity-60">
<span class="font-label-md text-label-md">Passed</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors group-hover/cell:bg-surface-container">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="maintenance-stripe text-on-error rounded-lg p-3 flex flex-col justify-center border border-error-container">
<span class="font-label-md text-label-md font-bold drop-shadow-md">Maintenance</span>
</div>
</div>
<!-- 09:00 -->
<div class="grid grid-cols-[80px_repeat(5,1fr)] gap-2 mb-2">
<div class="text-right pr-4 text-on-surface font-label-md text-label-md flex items-center justify-end">09:00</div>
<div class="bg-surface-container-high border-2 border-primary rounded-lg p-3 flex flex-col justify-between cursor-pointer shadow-[0_0_15px_rgba(74,222,128,0.2)]">
<div class="flex justify-between items-start">
<span class="font-label-md text-label-md text-on-surface font-bold">Tim Garuda</span>
<span class="material-symbols-outlined text-primary text-[18px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<div class="flex gap-2 mt-2">
<span class="bg-surface-variant text-on-surface-variant px-2 py-1 rounded text-xs">Rp 150k DP</span>
</div>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
</div>
<!-- 10:00 to 23:00 (Simplified for brevity, repeating empty state pattern) -->
<div class="grid grid-cols-[80px_repeat(5,1fr)] gap-2 mb-2">
<div class="text-right pr-4 text-on-surface-variant font-label-md text-label-md flex items-center justify-end">10:00</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
<div class="border-2 border-dashed border-primary/40 rounded-lg p-3 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
<span class="text-primary font-label-md text-label-md">+ Kosong</span>
</div>
</div>
</div>
</div>
</main>
<!-- POS Checkout Right Sidebar -->
<aside class="fixed right-0 top-0 h-screen w-96 bg-surface-container border-l border-outline-variant flex flex-col z-20 shadow-[-5px_0_25px_rgba(0,0,0,0.5)]">
<!-- Header -->
<div class="p-container-margin border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
<h2 class="font-headline-md text-headline-md font-bold text-on-surface">POS Checkout</h2>
<button class="text-on-surface-variant hover:text-on-surface">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
<!-- Quick Add F&B -->
<div class="p-container-margin border-b border-outline-variant overflow-y-auto max-h-[409px]">
<div class="flex justify-between items-center mb-4">
<h3 class="font-label-md text-label-md text-on-surface-variant">Quick Add</h3>
<button class="text-primary font-label-sm text-label-sm flex items-center gap-1 hover:underline">
<span class="material-symbols-outlined text-[16px]">search</span> Cari
                </button>
</div>
<div class="grid grid-cols-2 gap-3">
<button class="bg-surface-variant border border-outline-variant hover:border-primary hover:bg-surface-container-highest rounded-lg p-3 text-left transition-colors group flex flex-col gap-1">
<span class="material-symbols-outlined text-on-surface-variant group-hover:text-primary">water_drop</span>
<span class="font-label-md text-label-md text-on-surface block mt-1">Mineral Water</span>
<span class="font-label-sm text-label-sm text-primary block">Rp 5.000</span>
</button>
<button class="bg-surface-variant border border-outline-variant hover:border-primary hover:bg-surface-container-highest rounded-lg p-3 text-left transition-colors group flex flex-col gap-1">
<span class="material-symbols-outlined text-on-surface-variant group-hover:text-primary">sports_bar</span>
<span class="font-label-md text-label-md text-on-surface block mt-1">Isotonic</span>
<span class="font-label-sm text-label-sm text-primary block">Rp 10.000</span>
</button>
<button class="bg-surface-variant border border-outline-variant hover:border-primary hover:bg-surface-container-highest rounded-lg p-3 text-left transition-colors group flex flex-col gap-1">
<span class="material-symbols-outlined text-on-surface-variant group-hover:text-primary">sports_soccer</span>
<span class="font-label-md text-label-md text-on-surface block mt-1">Sewa Bola</span>
<span class="font-label-sm text-label-sm text-primary block">Rp 15.000</span>
</button>
<button class="bg-surface border border-dashed border-outline-variant hover:border-primary rounded-lg p-3 flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors h-full">
<span class="material-symbols-outlined">add</span>
<span class="font-label-sm text-label-sm mt-1">More Items</span>
</button>
</div>
</div>
<!-- Active Booking Summary -->
<div class="flex-1 flex flex-col p-container-margin bg-surface-container-lowest">
<h3 class="font-label-md text-label-md text-on-surface-variant mb-4">Active Booking Summary</h3>
<div class="bg-surface-variant rounded-lg p-4 mb-4 border border-outline-variant">
<div class="flex justify-between items-center mb-2">
<span class="font-label-md text-label-md text-on-surface">Tim Garuda</span>
<span class="bg-surface-container px-2 py-1 rounded text-xs text-on-surface-variant">Lap 1 (A) • 09:00 - 11:00</span>
</div>
</div>
<div class="flex-1"></div> <!-- Spacer -->
<!-- Calculation List -->
<div class="space-y-3 border-t border-outline-variant pt-4 mb-6">
<div class="flex justify-between font-body-md text-body-md">
<span class="text-on-surface-variant">Biaya Lapangan</span>
<span class="text-on-surface">Rp 300.000</span>
</div>
<div class="flex justify-between font-body-md text-body-md">
<span class="text-on-surface-variant">DP Dibayar</span>
<span class="text-error">-Rp 150.000</span>
</div>
<div class="flex justify-between font-body-md text-body-md">
<span class="text-on-surface-variant">Tambahan Kantin</span>
<span class="text-on-surface">Rp 20.000</span>
</div>
</div>
<!-- Total & Action -->
<div class="bg-surface-container-high p-4 rounded-xl border border-outline-variant shadow-lg backdrop-blur-md">
<div class="flex justify-between items-end mb-4">
<span class="font-label-md text-label-md text-on-surface-variant">Total Akhir</span>
<span class="font-headline-lg text-headline-lg text-primary font-black drop-shadow-[0_0_10px_rgba(74,222,128,0.3)]">Rp 170.000</span>
</div>
<button class="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-primary-fixed-dim transition-colors shadow-[0_0_20px_rgba(74,222,128,0.2)]">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">print</span>
                    Bayar &amp; Cetak
                </button>
</div>
</div>
</aside>
</body></html>

<!DOCTYPE html >

    <html class="dark" lang="id"><head>
        <meta charset="utf-8" />
        <meta content="width=device-width, initial-scale=1.0" name="viewport" />
        <title>FutsalPro Admin - Components Showcase</title>
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Montserrat:wght@700;800&amp;display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
        <script id="tailwind-config">
            tailwind.config = {
                darkMode: "class",
            theme: {
                extend: {
                "colors": {
                "inverse-primary": "#006d36",
            "surface-container-highest": "#2f372f",
            "on-error-container": "#ffdad6",
            "on-surface-variant": "#bccabb",
            "secondary-fixed-dim": "#adc6ff",
            "primary-container": "#4ade80",
            "on-tertiary-fixed": "#301400",
            "surface-container": "#1a211b",
            "primary-fixed": "#6dfe9c",
            "secondary-fixed": "#d8e2ff",
            "outline": "#869486",
            "surface-container-low": "#161d17",
            "surface-bright": "#333b34",
            "background": "#0e150f",
            "surface-dim": "#0e150f",
            "on-error": "#690005",
            "tertiary-container": "#ffb47f",
            "outline-variant": "#3d4a3e",
            "on-secondary": "#002e6a",
            "on-secondary-fixed-variant": "#004395",
            "on-background": "#dde5da",
            "on-primary-fixed": "#00210c",
            "error": "#ffb4ab",
            "surface-container-lowest": "#09100a",
            "surface-container-high": "#242c25",
            "on-secondary-container": "#e6ecff",
            "on-primary": "#003919",
            "error-container": "#93000a",
            "inverse-on-surface": "#2b322b",
            "tertiary-fixed-dim": "#ffb784",
            "tertiary": "#ffd9c1",
            "on-primary-fixed-variant": "#005227",
            "on-primary-container": "#005e2d",
            "on-tertiary-container": "#794418",
            "on-secondary-fixed": "#001a42",
            "on-tertiary-fixed-variant": "#6c3a0f",
            "surface-tint": "#4de082",
            "secondary": "#adc6ff",
            "primary-fixed-dim": "#4de082",
            "inverse-surface": "#dde5da",
            "primary": "#6bfb9a",
            "surface": "#0e150f",
            "on-surface": "#dde5da",
            "surface-variant": "#2f372f",
            "secondary-container": "#0566d9",
            "tertiary-fixed": "#ffdcc6",
            "on-tertiary": "#4f2500"
                    },
            "borderRadius": {
                "DEFAULT": "0.25rem",
            "lg": "0.5rem",
            "xl": "0.75rem",
            "full": "9999px"
                    },
            "spacing": {
                "gutter": "12px",
            "unit": "4px",
            "stack-gap-md": "16px",
            "container-margin": "20px",
            "stack-gap-sm": "8px",
            "stack-gap-lg": "24px"
                    },
            "fontFamily": {
                "label-sm": ["Inter"],
            "label-md": ["Inter"],
            "headline-lg": ["Montserrat"],
            "body-md": ["Inter"],
            "body-lg": ["Inter"],
            "headline-md": ["Montserrat"],
            "headline-lg-mobile": ["Montserrat"],
            "display-lg": ["Montserrat"]
                    },
            "fontSize": {
                "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "500" }],
            "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
            "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
            "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400" }],
            "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400" }],
            "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700" }],
            "headline-lg-mobile": ["24px", {"lineHeight": "32px", "fontWeight": "700" }],
            "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800" }]
                    }
                }
            }
        }
        </script>
        <style>
            body {background - color: #0F172A; } /* Fallback to slate-900 equivalent as requested in prompt, ignoring background config token to fulfill prompt specific request of slate-900 canvas */
            .glass-panel {
                background - color: rgba(30, 41, 59, 0.7); /* Dark Slate at 70% */
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
            .neon-glow {
                box - shadow: 0 0 15px rgba(74, 222, 128, 0.3);
        }
            .neon-glow:hover {
                box - shadow: 0 0 25px rgba(74, 222, 128, 0.5);
        }
        </style>
    </head>
        <body class="text-on-surface font-body-md min-h-screen p-container-margin md:p-stack-gap-lg flex flex-col items-center justify-center">
            <div class="w-full max-w-7xl mx-auto">
                <h1 class="font-headline-lg text-headline-lg text-primary mb-stack-gap-lg text-center">FutsalPro Admin Components</h1>
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-stack-gap-lg">
                    <!-- 1. Inventaris & Settings View -->
                    <div class="glass-panel rounded-lg p-container-margin flex flex-col gap-stack-gap-md relative overflow-hidden group">
                        <div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                        <h2 class="font-headline-md text-headline-md text-on-surface">Pengaturan Sistem</h2>
                        <div class="bg-surface-container rounded-lg p-stack-gap-md flex justify-between items-center border border-outline-variant">
                            <div>
                                <p class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-unit">Tarif Default</p>
                                <p class="font-body-lg text-body-lg font-semibold text-on-surface">Harga Dasar Lapangan: Rp 150.000/Jam</p>
                            </div>
                            <button aria-label="Edit Harga" class="p-unit rounded-full bg-surface-container-highest hover:bg-primary-container hover:text-on-primary-container transition-colors text-primary flex items-center justify-center">
                                <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">edit</span>
                            </button>
                        </div>
                        <div class="mt-stack-gap-sm">
                            <div class="flex justify-between items-center mb-stack-gap-sm">
                                <h3 class="font-label-md text-label-md text-on-surface">Akun Staf</h3>
                                <button class="flex items-center gap-unit px-stack-gap-sm py-unit rounded-lg border border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors text-label-sm font-label-sm">
                                    <span class="material-symbols-outlined text-[18px]">add</span>
                                    Tambah Staf
                                </button>
                            </div>
                            <div class="bg-surface-container rounded-lg border border-outline-variant overflow-hidden">
                                <div class="flex justify-between items-center p-stack-gap-md border-b border-outline-variant">
                                    <div class="flex items-center gap-stack-gap-sm">
                                        <div class="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                                            <span class="material-symbols-outlined text-[16px]">person</span>
                                        </div>
                                        <div>
                                            <p class="font-body-md text-body-md font-medium">Admin Pagi</p>
                                            <p class="font-label-sm text-label-sm text-on-surface-variant">Shift: 08:00 - 16:00</p>
                                        </div>
                                    </div>
                                    <span class="px-2 py-1 bg-primary/20 text-primary rounded text-label-sm font-label-sm">Aktif</span>
                                </div>
                                <div class="flex justify-between items-center p-stack-gap-md">
                                    <div class="flex items-center gap-stack-gap-sm">
                                        <div class="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant">
                                            <span class="material-symbols-outlined text-[16px]">person</span>
                                        </div>
                                        <div>
                                            <p class="font-body-md text-body-md font-medium">Admin Malam</p>
                                            <p class="font-label-sm text-label-sm text-on-surface-variant">Shift: 16:00 - 00:00</p>
                                        </div>
                                    </div>
                                    <span class="px-2 py-1 bg-surface-container-highest text-on-surface-variant rounded text-label-sm font-label-sm">Offline</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- 2. Manual Booking Modal (Overlay representation) -->
                    <div class="relative rounded-lg overflow-hidden border border-outline-variant flex items-center justify-center bg-surface p-container-margin" style="background-image: radial-gradient(circle at center, #1a211b 0%, #0e150f 100%);">
                        <!-- Simulated Modal Overlay -->
                        <div class="glass-panel w-full max-w-md rounded-lg p-stack-gap-lg shadow-2xl relative z-10 border border-outline-variant">
                            <div class="flex justify-between items-center mb-stack-gap-md">
                                <h2 class="font-headline-md text-headline-md text-on-surface">Buat Pesanan Manual (Walk-in)</h2>
                                <button class="text-on-surface-variant hover:text-on-surface transition-colors">
                                    <span class="material-symbols-outlined">close</span>
                                </button>
                            </div>
                            <form class="flex flex-col gap-stack-gap-md">
                                <div>
                                    <label class="block font-label-sm text-label-sm text-on-surface-variant mb-unit">Nama Tim</label>
                                    <input class="w-full bg-surface-container border border-outline-variant rounded-lg px-stack-gap-sm py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Masukkan nama tim" type="text" />
                                </div>
                                <div>
                                    <label class="block font-label-sm text-label-sm text-on-surface-variant mb-unit">Durasi Main</label>
                                    <div class="relative">
                                        <select class="w-full appearance-none bg-surface-container border border-outline-variant rounded-lg px-stack-gap-sm py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pr-10">
                                            <option>1 Jam</option>
                                            <option>2 Jam</option>
                                            <option>3 Jam</option>
                                        </select>
                                        <span class="material-symbols-outlined absolute right-3 top-2.5 text-on-surface-variant pointer-events-none">expand_more</span>
                                    </div>
                                </div>
                                <label class="flex items-center gap-stack-gap-sm cursor-pointer mt-stack-gap-sm group">
                                    <input class="form-checkbox bg-surface-container border-outline-variant text-primary focus:ring-primary focus:ring-offset-surface rounded w-5 h-5 transition-colors" type="checkbox" />
                                    <span class="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">Langsung Bayar Lunas (Cash)</span>
                                </label>
                                <button class="w-full bg-primary text-[#000000] font-label-md text-label-md py-3 rounded-lg mt-stack-gap-md neon-glow transition-all active:scale-[0.98]" type="button">
                                    Kunci Jadwal
                                </button>
                            </form>
                        </div>
                    </div>
                    <!-- 3. Destructive Action Modal -->
                    <div class="relative rounded-lg overflow-hidden border border-outline-variant flex items-center justify-center bg-surface p-container-margin" style="background-image: radial-gradient(circle at center, #241416 0%, #0e150f 100%);">
                        <div class="glass-panel w-full max-w-sm rounded-lg p-stack-gap-lg shadow-2xl relative z-10 border border-error/30 flex flex-col items-center text-center">
                            <div class="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center mb-stack-gap-md">
                                <span class="material-symbols-outlined text-error text-[32px]" style="font-variation-settings: 'FILL' 1;">warning</span>
                            </div>
                            <h2 class="font-headline-md text-headline-md text-on-surface mb-stack-gap-sm">Batalkan Pesanan?</h2>
                            <p class="font-body-md text-body-md text-on-surface-variant mb-stack-gap-lg">
                                Yakin ingin menghapus jadwal Tim Elang (Lap 4)? Slot jam ini akan kembali kosong.
                            </p>
                            <div class="flex gap-stack-gap-md w-full">
                                <button class="flex-1 px-stack-gap-md py-2.5 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors font-label-md text-label-md" type="button">
                                    Batal
                                </button>
                                <button class="flex-1 px-stack-gap-md py-2.5 rounded-lg bg-error text-on-error hover:bg-error/90 transition-colors font-label-md text-label-md shadow-[0_0_15px_rgba(255,180,171,0.2)]" type="button">
                                    Hapus Jadwal
                                </button>
                            </div>
                        </div>
                    </div>
                    <!-- 4. Toast Notifications -->
                    <div class="glass-panel rounded-lg p-container-margin flex flex-col justify-center items-center gap-stack-gap-lg border border-outline-variant">
                        <!-- Success Toast -->
                        <div class="flex items-center gap-stack-gap-sm bg-surface-container-high border border-primary/30 rounded-lg p-stack-gap-sm pl-stack-gap-md pr-stack-gap-lg shadow-lg w-full max-w-md animate-[slideIn_0.3s_ease-out]">
                            <div class="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                <span class="material-symbols-outlined text-primary text-[20px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                            </div>
                            <p class="font-body-md text-body-md text-on-surface">Berhasil! Pembayaran DP Tim FC telah diverifikasi.</p>
                            <button aria-label="Close" class="ml-auto text-on-surface-variant hover:text-on-surface">
                                <span class="material-symbols-outlined text-[18px]">close</span>
                            </button>
                        </div>
                        <!-- Warning Toast -->
                        <div class="flex items-center gap-stack-gap-sm bg-surface-container-high border border-tertiary-container/30 rounded-lg p-stack-gap-sm pl-stack-gap-md pr-stack-gap-lg shadow-lg w-full max-w-md animate-[slideIn_0.4s_ease-out]">
                            <div class="w-8 h-8 rounded-full bg-tertiary-container/20 flex items-center justify-center flex-shrink-0">
                                <span class="material-symbols-outlined text-tertiary-container text-[20px]" style="font-variation-settings: 'FILL' 1;">warning</span>
                            </div>
                            <p class="font-body-md text-body-md text-on-surface">Peringatan: Stok Air Mineral sisa 5 botol.</p>
                            <button aria-label="Close" class="ml-auto text-on-surface-variant hover:text-on-surface">
                                <span class="material-symbols-outlined text-[18px]">close</span>
                            </button>
                        </div>
                        <style>
                            @keyframes slideIn {
                                from {transform: translateY(20px); opacity: 0; }
                            to {transform: translateY(0); opacity: 1; }
                    }
                        </style>
                    </div>
                </div>
            </div>
        </body></html>