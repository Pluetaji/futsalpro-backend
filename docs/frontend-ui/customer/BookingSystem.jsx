<!DOCTYPE html><html class="dark" lang="id"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>FUTSALPRO - Booking</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Montserrat:wght@700;800&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed": "#001a42",
                        "on-secondary-container": "#e6ecff",
                        "outline": "#869486",
                        "on-surface-variant": "#bccabb",
                        "secondary-container": "#0566d9",
                        "surface-dim": "#0e150f",
                        "primary": "#6bfb9a",
                        "on-secondary": "#002e6a",
                        "surface": "#0e150f",
                        "on-primary": "#003919",
                        "outline-variant": "#3d4a3e",
                        "surface-container-highest": "#2f372f",
                        "on-primary-container": "#005e2d",
                        "surface-container-lowest": "#09100a",
                        "secondary": "#adc6ff",
                        "on-primary-fixed": "#00210c",
                        "on-tertiary-fixed": "#301400",
                        "on-tertiary-fixed-variant": "#6c3a0f",
                        "on-secondary-fixed-variant": "#004395",
                        "error": "#ffb4ab",
                        "surface-tint": "#4de082",
                        "tertiary": "#ffd9c1",
                        "inverse-on-surface": "#2b322b",
                        "on-tertiary": "#4f2500",
                        "primary-fixed": "#6dfe9c",
                        "secondary-fixed": "#d8e2ff",
                        "tertiary-fixed-dim": "#ffb784",
                        "surface-bright": "#333b34",
                        "on-primary-fixed-variant": "#005227",
                        "surface-variant": "#2f372f",
                        "surface-container": "#1a211b",
                        "background": "#0e150f",
                        "on-tertiary-container": "#794418",
                        "on-error": "#690005",
                        "error-container": "#93000a",
                        "primary-container": "#4ade80",
                        "primary-fixed-dim": "#4de082",
                        "secondary-fixed-dim": "#adc6ff",
                        "tertiary-fixed": "#ffdcc6",
                        "inverse-primary": "#006d36",
                        "surface-container-high": "#242c25",
                        "surface-container-low": "#161d17",
                        "on-surface": "#dde5da",
                        "tertiary-container": "#ffb47f",
                        "on-error-container": "#ffdad6",
                        "on-background": "#dde5da",
                        "inverse-surface": "#dde5da"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "gutter": "12px",
                        "stack-gap-md": "16px",
                        "stack-gap-sm": "8px",
                        "container-margin": "20px",
                        "stack-gap-lg": "24px",
                        "unit": "4px"
                    },
                    "fontFamily": {
                        "body-lg": ["Inter"],
                        "display-lg": ["Montserrat"],
                        "body-md": ["Inter"],
                        "label-sm": ["Inter"],
                        "headline-md": ["Montserrat"],
                        "label-md": ["Inter"],
                        "headline-lg-mobile": ["Montserrat"],
                        "headline-lg": ["Montserrat"]
                    },
                    "fontSize": {
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-sm": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "headline-lg-mobile": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }]
                    }
                }
            }
        }
    </script>
<style>
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen flex flex-col justify-center items-center">
<!-- Mobile Container -->
<div class="w-full max-w-md bg-surface min-h-screen relative shadow-2xl flex flex-col overflow-hidden pb-[90px] pt-16">
<!-- TopAppBar -->
<header class="bg-surface/80 backdrop-blur-md font-headline-md text-headline-md-mobile fixed top-0 w-full flex justify-between items-center px-container-margin h-16 z-50 flat no shadows max-w-md mx-auto">
<div class="flex items-center gap-2 hover:opacity-80 transition-opacity">
<span class="material-symbols-outlined text-primary text-[28px]" style="font-variation-settings: 'FILL' 1;">sports_soccer</span>
<span class="font-display-lg text-headline-md text-primary tracking-tighter">FUTSALPRO</span>
</div>
<button class="text-primary hover:opacity-80 transition-opacity font-label-md text-label-md bg-surface-container px-4 py-2 rounded-full border border-outline-variant Active: scale-95 duration-150">
                Login
            </button>
</header>
<!-- Hero Placeholder -->
<div class="w-full h-[240px] bg-gradient-to-b from-surface-container-high to-surface relative overflow-hidden flex items-center justify-center border-b border-surface-container-highest">
<div class="absolute inset-0 bg-secondary/5 animate-pulse"></div>
<div class="flex flex-col items-center gap-2 z-10">
<span class="material-symbols-outlined text-surface-variant text-[48px]">view_in_ar</span>
<p class="font-label-sm text-label-sm text-on-surface-variant">3D Court Visualization Loading...</p>
</div>
</div>
<main class="flex-1 flex flex-col w-full">
<!-- Date Picker -->
<div class="w-full px-container-margin py-4 border-b border-surface-container-highest">
<div class="flex overflow-x-auto hide-scrollbar gap-stack-gap-md pb-1 snap-x">
<!-- Date Cards -->
<div class="snap-start shrink-0 w-[60px] h-[80px] rounded-xl flex flex-col items-center justify-center bg-surface-container border border-outline-variant text-on-surface-variant cursor-pointer hover:bg-surface-container-high transition-colors">
<span class="font-label-sm text-label-sm uppercase tracking-wider">Mon</span>
<span class="font-headline-md text-headline-md mt-1">12</span>
</div>
<!-- Active Date -->
<div class="snap-start shrink-0 w-[60px] h-[80px] rounded-xl flex flex-col items-center justify-center bg-surface-container-high border-b-2 border-b-primary text-primary cursor-pointer transition-colors shadow-[0_4px_20px_-4px_rgba(107,251,154,0.15)] relative overflow-hidden">
<div class="absolute inset-x-0 bottom-0 h-8 bg-primary/10"></div>
<span class="font-label-sm text-label-sm uppercase tracking-wider font-bold">Tue</span>
<span class="font-headline-md text-headline-md mt-1">13</span>
</div>
<div class="snap-start shrink-0 w-[60px] h-[80px] rounded-xl flex flex-col items-center justify-center bg-surface-container border border-outline-variant text-on-surface-variant cursor-pointer hover:bg-surface-container-high transition-colors">
<span class="font-label-sm text-label-sm uppercase tracking-wider">Wed</span>
<span class="font-headline-md text-headline-md mt-1">14</span>
</div>
<div class="snap-start shrink-0 w-[60px] h-[80px] rounded-xl flex flex-col items-center justify-center bg-surface-container border border-outline-variant text-on-surface-variant cursor-pointer hover:bg-surface-container-high transition-colors">
<span class="font-label-sm text-label-sm uppercase tracking-wider">Thu</span>
<span class="font-headline-md text-headline-md mt-1">15</span>
</div>
<div class="snap-start shrink-0 w-[60px] h-[80px] rounded-xl flex flex-col items-center justify-center bg-surface-container border border-outline-variant text-on-surface-variant cursor-pointer hover:bg-surface-container-high transition-colors">
<span class="font-label-sm text-label-sm uppercase tracking-wider">Fri</span>
<span class="font-headline-md text-headline-md mt-1">16</span>
</div>
<div class="snap-start shrink-0 w-[60px] h-[80px] rounded-xl flex flex-col items-center justify-center bg-surface-container border border-outline-variant text-on-surface-variant cursor-pointer hover:bg-surface-container-high transition-colors">
<span class="font-label-sm text-label-sm uppercase tracking-wider">Sat</span>
<span class="font-headline-md text-headline-md mt-1">17</span>
</div>
</div>
</div>
<!-- Court Tabs -->
<div class="w-full px-container-margin py-3">
<div class="flex overflow-x-auto hide-scrollbar gap-stack-gap-sm snap-x">
<!-- Active Tab -->
<button class="snap-start shrink-0 px-5 py-2 rounded-full bg-surface-container-high border border-outline-variant text-primary font-label-md text-label-md flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                        Lapangan 1
                    </button>
<!-- Inactive Tabs -->
<button class="snap-start shrink-0 px-5 py-2 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-high transition-colors">
                        Lapangan 2
                    </button>
<button class="snap-start shrink-0 px-5 py-2 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-high transition-colors">
                        Lapangan 3
                    </button>
<button class="snap-start shrink-0 px-5 py-2 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-high transition-colors">
                        Lapangan 4
                    </button>
</div>
</div>
<!-- Time Slot Grid -->
<div class="px-container-margin py-2 pb-6">
<div class="grid grid-cols-3 gap-3">
<!-- 08:00 Available -->
<button class="h-12 rounded-lg border border-primary text-primary font-label-md text-label-md bg-transparent hover:bg-primary/10 transition-colors flex items-center justify-center relative overflow-hidden">
                        08:00
                    </button>
<!-- 09:00 Booked -->
<div class="h-12 rounded-lg bg-surface-container-highest text-on-surface-variant/50 font-label-md text-label-md flex flex-col items-center justify-center opacity-70 cursor-not-allowed">
<span class="line-through decoration-on-surface-variant/40">09:00</span>
<span class="font-label-sm text-[10px] leading-none mt-1">Terisi</span>
</div>
<!-- 10:00 Available -->
<button class="h-12 rounded-lg border border-primary text-primary font-label-md text-label-md bg-transparent hover:bg-primary/10 transition-colors flex items-center justify-center relative overflow-hidden">
                        10:00
                    </button>
<!-- 11:00 Booked -->
<div class="h-12 rounded-lg bg-surface-container-highest text-on-surface-variant/50 font-label-md text-label-md flex flex-col items-center justify-center opacity-70 cursor-not-allowed">
<span class="line-through decoration-on-surface-variant/40">11:00</span>
<span class="font-label-sm text-[10px] leading-none mt-1">Terisi</span>
</div>
<!-- 13:00 Booked -->
<div class="h-12 rounded-lg bg-surface-container-highest text-on-surface-variant/50 font-label-md text-label-md flex flex-col items-center justify-center opacity-70 cursor-not-allowed">
<span class="line-through decoration-on-surface-variant/40">13:00</span>
<span class="font-label-sm text-[10px] leading-none mt-1">Terisi</span>
</div>
<!-- 14:00 Available -->
<button class="h-12 rounded-lg border border-primary text-primary font-label-md text-label-md bg-transparent hover:bg-primary/10 transition-colors flex items-center justify-center relative overflow-hidden">
                        14:00
                    </button>
<!-- 15:00 Available -->
<button class="h-12 rounded-lg border border-primary text-primary font-label-md text-label-md bg-transparent hover:bg-primary/10 transition-colors flex items-center justify-center relative overflow-hidden">
                        15:00
                    </button>
<!-- 16:00 Booked -->
<div class="h-12 rounded-lg bg-surface-container-highest text-on-surface-variant/50 font-label-md text-label-md flex flex-col items-center justify-center opacity-70 cursor-not-allowed">
<span class="line-through decoration-on-surface-variant/40">16:00</span>
<span class="font-label-sm text-[10px] leading-none mt-1">Terisi</span>
</div>
<!-- 17:00 Selected -->
<button class="h-12 rounded-lg bg-secondary-container text-white font-label-md text-label-md flex items-center justify-center border border-secondary-container shadow-[0_0_15px_rgba(5,102,217,0.4)] relative">
                        17:00
                        <span class="absolute top-1 right-1 w-1.5 h-1.5 bg-white rounded-full"></span>
</button>
<!-- 18:00 Selected -->
<button class="h-12 rounded-lg bg-secondary-container text-white font-label-md text-label-md flex items-center justify-center border border-secondary-container shadow-[0_0_15px_rgba(5,102,217,0.4)] relative">
                        18:00
                        <span class="absolute top-1 right-1 w-1.5 h-1.5 bg-white rounded-full"></span>
</button>
<!-- 19:00 Available -->
<button class="h-12 rounded-lg border border-primary text-primary font-label-md text-label-md bg-transparent hover:bg-primary/10 transition-colors flex items-center justify-center relative overflow-hidden">
                        19:00
                    </button>
<!-- 20:00 Available -->
<button class="h-12 rounded-lg border border-primary text-primary font-label-md text-label-md bg-transparent hover:bg-primary/10 transition-colors flex items-center justify-center relative overflow-hidden">
                        20:00
                    </button>
<!-- 21:00 Booked -->
<div class="h-12 rounded-lg bg-surface-container-highest text-on-surface-variant/50 font-label-md text-label-md flex flex-col items-center justify-center opacity-70 cursor-not-allowed">
<span class="line-through decoration-on-surface-variant/40">21:00</span>
<span class="font-label-sm text-[10px] leading-none mt-1">Terisi</span>
</div>
</div>
</div>
</main>
<!-- BottomNavBar / Checkout Bar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-between items-center px-container-margin py-4 bg-surface-container/70 dark:bg-surface-container/70 backdrop-blur-xl border-t border-white/5 rounded-t-xl shadow-lg shadow-primary/20 max-w-md mx-auto right-0">
<div class="flex flex-col items-start justify-center text-on-surface px-2">
<span class="font-label-sm text-label-sm text-on-surface-variant mb-0.5">Lapangan 1 | 2 Jam</span>
<span class="font-headline-md text-[20px] font-bold text-on-surface">Rp 300.000</span>
</div>
<button class="flex flex-row items-center justify-center bg-primary text-on-primary rounded-full px-6 py-3 font-bold font-label-md text-label-md hover:brightness-110 Active: scale-[0.98] transition-transform shadow-[0_0_20px_rgba(107,251,154,0.3)]">
                Lanjut Pembayaran
                <span class="material-symbols-outlined ml-2 text-[20px]">arrow_forward</span>
</button>
</nav>
</div>
</body></html>

<!DOCTYPE html><html class="dark" lang="en"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>FutsalPro - Login</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com" rel="preconnect">
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Montserrat:wght@700;800&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary-fixed-dim": "#4de082", "on-tertiary-fixed-variant": "#6c3a0f", "on-primary-fixed": "#00210c",
                        "surface-container-lowest": "#09100a", "surface-bright": "#333b34", "secondary": "#adc6ff",
                        "on-secondary-fixed": "#001a42", "tertiary-fixed-dim": "#ffb784", "secondary-fixed": "#d8e2ff",
                        "on-surface": "#dde5da", "error-container": "#93000a", "on-tertiary-container": "#794418",
                        "tertiary-fixed": "#ffdcc6", "secondary-container": "#0566d9", "on-primary": "#003919",
                        "secondary-fixed-dim": "#adc6ff", "on-primary-fixed-variant": "#005227", "primary": "#6bfb9a",
                        "primary-container": "#4ade80", "error": "#ffb4ab", "primary-fixed": "#6dfe9c",
                        "on-tertiary-fixed": "#301400", "on-primary-container": "#005e2d", "tertiary-container": "#ffb47f",
                        "on-surface-variant": "#bccabb", "outline-variant": "#3d4a3e", "background": "#0e150f",
                        "surface-variant": "#2f372f", "on-background": "#dde5da", "on-error-container": "#ffdad6",
                        "surface-tint": "#4de082", "surface-container-low": "#161d17", "outline": "#869486",
                        "surface-container": "#1a211b", "tertiary": "#ffd9c1", "on-tertiary": "#4f2500",
                        "on-error": "#690005", "on-secondary-container": "#e6ecff", "inverse-on-surface": "#2b322b",
                        "surface-dim": "#0e150f", "on-secondary-fixed-variant": "#004395", "inverse-primary": "#006d36",
                        "surface": "#0e150f", "surface-container-highest": "#2f372f", "on-secondary": "#002e6a",
                        "surface-container-high": "#242c25", "inverse-surface": "#dde5da"
                    },
                    borderRadius: { "DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px" },
                    spacing: { "stack-gap-md": "16px", "container-margin": "20px", "gutter": "12px", "stack-gap-sm": "8px", "stack-gap-lg": "24px", "unit": "4px" },
                    fontFamily: {
                        "body-lg": ["Inter"], "label-sm": ["Inter"], "headline-lg": ["Montserrat"],
                        "headline-lg-mobile": ["Montserrat"], "body-md": ["Inter"], "label-md": ["Inter"],
                        "headline-md": ["Montserrat"], "display-lg": ["Montserrat"]
                    },
                    fontSize: {
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                        "label-sm": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                        "headline-lg-mobile": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800" }]
                    }
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        /* Hide scrollbar for clean modal look */
        ::-webkit-scrollbar { display: none; }
    </style>
</head>
<body class="bg-background min-h-screen w-full relative flex items-center justify-center font-body-md text-on-surface antialiased overflow-hidden">
<!-- Background Layer: Simulated Blurred Court -->
<div class="absolute inset-0 z-0">
<div class="absolute inset-0 bg-black/60 z-10"></div>
<div class="w-full h-full bg-cover bg-center blur-md scale-105" data-alt="A dynamic, high-contrast photograph of an indoor futsal court at night, illuminated by bright overhead LED lights. The scene is shot from a low angle, emphasizing the bright neon green artificial turf and crisp white boundary lines. The surrounding environment is cast in deep slate and navy shadows. The aesthetic is modern, urban, and high-energy, perfectly suited as a dramatic background for an elite sports app." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCjYhdoAKqYUeEIXIEj2rJk_Xa5ZaU8Jc3N2ftcjfnDMikob_sNuxl8Gt-hw-vyU24coxRCGC31pT8QghvXiIVkCrM7VDGfFjNatU4a0r48NMtOq_eQ7nRU3GudhYOZ15_xjMyUB8Iizis8uYJQRIOmRxtIyHH8WZmTMLXEfBNDNDSatdzlfpPBZfKyNvDtLE2CPQVZGRtZO85giLlzOhbANiuiOFWRd8RO5T_VnSdcA8cOJjPrkMLsnvW43YesJiQXxyXcLpngl3c');">
</div>
</div>
<!-- Main Content Canvas -->
<main class="relative z-20 w-full max-w-md px-container-margin">
<!-- Glassmorphism Modal -->
<div class="bg-surface-container-highest/70 backdrop-blur-xl border border-white/5 rounded-xl shadow-2xl p-6 md:p-8 flex flex-col gap-stack-gap-lg w-full transform transition-all duration-300">
<!-- Header -->
<div class="flex flex-col items-center text-center gap-stack-gap-sm mb-2">
<div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
<span class="material-symbols-outlined text-primary text-3xl" style="font-variation-settings: 'FILL' 1;">sports_soccer</span>
</div>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface tracking-tight">Selamat Datang Kembali</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Log in untuk mengelola booking dan jadwal main kamu.</p>
</div>
<!-- Form -->
<form class="flex flex-col gap-stack-gap-md" onsubmit="event.preventDefault();">
<!-- Input: Email/Phone -->
<div class="flex flex-col gap-unit">
<label class="font-label-md text-label-md text-on-surface-variant" for="identifier">Email / WhatsApp Number</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">person</span>
<input class="w-full bg-surface/50 border border-outline-variant rounded-lg py-3 pl-10 pr-4 text-on-surface font-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface transition-colors outline-none" id="identifier" placeholder="contoh@email.com atau 0812..." type="text">
</div>
</div>
<!-- Input: Password -->
<div class="flex flex-col gap-unit">
<label class="font-label-md text-label-md text-on-surface-variant" for="password">Password</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">lock</span>
<input class="w-full bg-surface/50 border border-outline-variant rounded-lg py-3 pl-10 pr-10 text-on-surface font-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface transition-colors outline-none" id="password" placeholder="••••••••" type="password">
<button class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors" type="button">
<span class="material-symbols-outlined text-xl">visibility_off</span>
</button>
</div>
</div>
<!-- Forgot Password -->
<div class="flex justify-end mt-1">
<a class="font-label-sm text-label-sm text-secondary hover:text-secondary-fixed transition-colors" href="#">Lupa password?</a>
</div>
<!-- Primary Submit Button -->
<button class="mt-2 w-full bg-primary text-on-primary font-label-md text-label-md font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_15px_rgba(107,251,154,0.15)] hover:shadow-[0_0_20px_rgba(107,251,154,0.3)]" type="submit">
                    Masuk &amp; Lanjutkan Pembayaran
                    <span class="material-symbols-outlined text-lg">arrow_forward</span>
</button>
</form>
<!-- Divider -->
<div class="flex items-center gap-4 w-full">
<div class="flex-1 h-px bg-outline-variant/50"></div>
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">atau</span>
<div class="flex-1 h-px bg-outline-variant/50"></div>
</div>
<!-- Secondary Action: Social Login -->
<button class="w-full bg-transparent border border-outline-variant text-on-surface font-label-md text-label-md py-3 rounded-lg flex items-center justify-center gap-3 hover:bg-surface-variant/50 active:bg-surface-variant transition-colors" type="button">
<svg class="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
</svg>
                Sign in with Google
            </button>
<!-- Sign Up Prompt -->
<div class="text-center mt-2">
<p class="font-body-md text-body-md text-on-surface-variant">
                    Belum punya akun? 
                    <a class="font-label-md text-label-md text-primary hover:text-primary-fixed transition-colors ml-1" href="#">Daftar Sekarang</a>
</p>
</div>
</div>
</main>
</body></html>

<!DOCTYPE html><html class="dark" lang="id"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Checkout - FutsalPro</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "primary-fixed-dim": "#4de082",
                        "on-tertiary-fixed-variant": "#6c3a0f",
                        "on-primary-fixed": "#00210c",
                        "surface-container-lowest": "#09100a",
                        "surface-bright": "#333b34",
                        "secondary": "#adc6ff",
                        "on-secondary-fixed": "#001a42",
                        "tertiary-fixed-dim": "#ffb784",
                        "secondary-fixed": "#d8e2ff",
                        "on-surface": "#dde5da",
                        "error-container": "#93000a",
                        "on-tertiary-container": "#794418",
                        "tertiary-fixed": "#ffdcc6",
                        "secondary-container": "#0566d9",
                        "on-primary": "#003919",
                        "secondary-fixed-dim": "#adc6ff",
                        "on-primary-fixed-variant": "#005227",
                        "primary": "#6bfb9a",
                        "primary-container": "#4ade80",
                        "error": "#ffb4ab",
                        "primary-fixed": "#6dfe9c",
                        "on-tertiary-fixed": "#301400",
                        "on-primary-container": "#005e2d",
                        "tertiary-container": "#ffb47f",
                        "on-surface-variant": "#bccabb",
                        "outline-variant": "#3d4a3e",
                        "background": "#0e150f",
                        "surface-variant": "#2f372f",
                        "on-background": "#dde5da",
                        "on-error-container": "#ffdad6",
                        "surface-tint": "#4de082",
                        "surface-container-low": "#161d17",
                        "outline": "#869486",
                        "surface-container": "#1a211b",
                        "tertiary": "#ffd9c1",
                        "on-tertiary": "#4f2500",
                        "on-error": "#690005",
                        "on-secondary-container": "#e6ecff",
                        "inverse-on-surface": "#2b322b",
                        "surface-dim": "#0e150f",
                        "on-secondary-fixed-variant": "#004395",
                        "inverse-primary": "#006d36",
                        "surface": "#0e150f",
                        "surface-container-highest": "#2f372f",
                        "on-secondary": "#002e6a",
                        "surface-container-high": "#242c25",
                        "inverse-surface": "#dde5da"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-gap-md": "16px",
                        "container-margin": "20px",
                        "gutter": "12px",
                        "stack-gap-sm": "8px",
                        "stack-gap-lg": "24px",
                        "unit": "4px"
                    },
                    "fontFamily": {
                        "body-lg": ["Inter"],
                        "label-sm": ["Inter"],
                        "headline-lg": ["Montserrat"],
                        "headline-lg-mobile": ["Montserrat"],
                        "body-md": ["Inter"],
                        "label-md": ["Inter"],
                        "headline-md": ["Montserrat"],
                        "display-lg": ["Montserrat"]
                    },
                    "fontSize": {
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                        "label-sm": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                        "headline-lg-mobile": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800" }]
                    }
                }
            }
        }
    </script>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<style>
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, h4, h5, h6, .font-display-lg, .font-headline-md, .font-headline-lg, .font-headline-lg-mobile { font-family: 'Montserrat', sans-serif; }
        
        /* Glassmorphism Utilities */
        .glass-panel {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .glow-active {
            box-shadow: 0 0 15px rgba(107, 251, 154, 0.3);
            border-color: rgba(107, 251, 154, 0.5);
        }

        .glow-red {
            text-shadow: 0 0 10px rgba(255, 180, 171, 0.5);
        }
    </style>
</head>
<body class="bg-background text-on-background antialiased min-h-screen pb-[100px]">
<!-- TopAppBar -->
<header class="bg-surface dark:bg-surface font-headline-md text-headline-md-mobile fixed top-0 w-full bg-surface/80 backdrop-blur-md flex justify-between items-center px-container-margin h-16 z-50">
<button class="text-primary hover:opacity-80 transition-opacity flex items-center justify-center p-2 rounded-full active:scale-95 duration-150">
<span class="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
</button>
<span class="font-display-lg text-headline-md text-primary tracking-tighter absolute left-1/2 -translate-x-1/2">FUTSALPRO</span>
</header>
<main class="pt-[88px] px-container-margin pb-stack-gap-lg max-w-md mx-auto">
<!-- Timer Section -->
<div class="mb-stack-gap-md text-center py-stack-gap-sm">
<p class="font-label-md text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">Selesaikan Pembayaran Dalam</p>
<p class="font-headline-lg-mobile text-headline-lg-mobile text-error glow-red font-mono" id="countdown">9:48</p>
</div>
<!-- Order Summary Card -->
<div class="glass-panel rounded-xl p-stack-gap-md mb-stack-gap-lg">
<div class="flex items-center gap-gutter mb-stack-gap-sm border-b border-white/10 pb-stack-gap-sm">
<span class="material-symbols-outlined text-primary" data-icon="sports_soccer">sports_soccer</span>
<h2 class="font-headline-md text-body-lg text-primary">Lapangan 1</h2>
</div>
<div class="flex flex-col gap-stack-gap-sm mb-stack-gap-md">
<div class="flex justify-between items-center text-on-surface">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-on-surface-variant text-[20px]" data-icon="schedule">schedule</span>
<span class="font-body-md text-body-md">18:00 - 20:00 (2 Jam)</span>
</div>
</div>
<div class="flex justify-between items-center text-on-surface">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-on-surface-variant text-[20px]" data-icon="calendar_month">calendar_month</span>
<span class="font-body-md text-body-md">24 Okt 2023</span>
</div>
</div>
</div>
<div class="flex justify-between items-end border-t border-white/10 pt-stack-gap-sm">
<span class="font-label-md text-label-md text-on-surface-variant">Total</span>
<span class="font-headline-md text-headline-md-mobile text-primary">Rp 300.000</span>
</div>
</div>
<!-- Payment Methods -->
<h3 class="font-headline-md text-[18px] text-on-surface mb-stack-gap-sm">Metode Pembayaran</h3>
<div class="flex flex-col gap-stack-gap-sm">
<!-- QRIS (Active) -->
<div class="glass-panel rounded-xl p-stack-gap-md cursor-pointer glow-active transition-all" onclick="selectPayment(this)">
<div class="flex justify-between items-center mb-stack-gap-sm">
<div class="flex items-center gap-gutter">
<div class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined text-primary" data-icon="qr_code_scanner">qr_code_scanner</span>
</div>
<span class="font-body-lg text-body-lg text-primary">QRIS</span>
</div>
<span class="material-symbols-outlined text-primary" data-icon="check_circle">check_circle</span>
</div>
<!-- Accordion Content -->
<div class="pt-stack-gap-sm border-t border-white/10 text-center payment-details">
<div class="w-48 h-48 bg-white mx-auto rounded-lg mb-stack-gap-sm flex items-center justify-center relative overflow-hidden" data-alt="A clean, high-contrast QR code generated for digital payments, centered in a pure white square container. The overall aesthetic is functional and sharp, optimized for a dark mode interface with deep slate backgrounds, providing a stark but necessary contrast for scanning." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAU1suUeelWGXQsaa4-QHfHaEncraLsR3ZaMMpmJeq5GQW_ywC56pCz4EcqA0flpZTufCroXnsgCipezhTBKuraA9JGLDGKm8Y8iFFdKVWwV5Rb9sFDEr3dZkqFkyHIOv9ko2MOwsDOjJxaXNRp0HeTN1kE6MPLmYyWS4EF3SXwvHJaVZ6BgnWWAZOtgIqU8zcvo4BlTa88pq7ipgzd3Rei9XvWbiYRZzMaShcE6lZAcJpo__F0BlNhHcwSUI-doI86orqVLiJ6wok'); background-size: cover;">
</div>
<p class="font-label-sm text-label-sm text-on-surface-variant">Scan QRIS ini menggunakan aplikasi M-Banking atau E-Wallet Anda.</p>
</div>
</div>
<!-- Bank Transfer -->
<div class="glass-panel rounded-xl p-stack-gap-md cursor-pointer opacity-70 hover:opacity-100 transition-all border border-white/5" onclick="selectPayment(this)">
<div class="flex justify-between items-center">
<div class="flex items-center gap-gutter">
<div class="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="account_balance">account_balance</span>
</div>
<span class="font-body-lg text-body-lg text-on-surface">Bank Transfer</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant hidden" data-icon="check_circle">check_circle</span>
</div>
<!-- Accordion Content (Hidden by default) -->
<div class="pt-stack-gap-sm border-t border-white/10 mt-stack-gap-sm hidden payment-details">
<p class="font-body-md text-body-md text-on-surface mb-2">BCA Virtual Account</p>
<div class="flex justify-between items-center bg-surface-container-high p-2 rounded-lg">
<span class="font-mono text-on-surface">8910 1234 5678</span>
<button class="text-primary font-label-sm text-label-sm px-2 py-1 rounded hover:bg-white/10">SALIN</button>
</div>
</div>
</div>
<!-- E-Wallet -->
<div class="glass-panel rounded-xl p-stack-gap-md cursor-pointer opacity-70 hover:opacity-100 transition-all border border-white/5" onclick="selectPayment(this)">
<div class="flex justify-between items-center">
<div class="flex items-center gap-gutter">
<div class="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="account_wallet">account_balance</span>
</div>
<span class="font-body-lg text-body-lg text-on-surface">E-Wallet</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant hidden" data-icon="check_circle">check_circle</span>
</div>
<!-- Accordion Content (Hidden by default) -->
<div class="pt-stack-gap-sm border-t border-white/10 mt-stack-gap-sm hidden payment-details">
<p class="font-label-sm text-label-sm text-on-surface-variant">Pilih E-Wallet:</p>
<div class="flex gap-2 mt-2">
<span class="px-3 py-1 rounded bg-surface-container-high text-on-surface font-label-sm">GoPay</span>
<span class="px-3 py-1 rounded bg-surface-container-high text-on-surface font-label-sm">OVO</span>
<span class="px-3 py-1 rounded bg-surface-container-high text-on-surface font-label-sm">Dana</span>
</div>
</div>
</div>
</div>
</main>
<!-- BottomNavBar (Used as Sticky Floating Action Bar based on styling instructions for checkout) -->
<nav class="bg-surface-container/70 dark:bg-surface-container/70 text-primary dark:text-primary font-label-md text-label-md font-display-lg fixed bottom-0 w-full rounded-t-xl backdrop-blur-xl shadow-lg shadow-primary/20 flex flex-col sm:flex-row justify-between items-center px-container-margin py-4 z-50 gap-4 sm:gap-0 border-t border-white/5">
<div class="flex flex-col">
<span class="text-on-surface-variant font-label-sm text-label-sm">Total Pembayaran</span>
<span class="font-headline-md text-headline-md-mobile text-primary">Rp 300.000</span>
</div>
<button class="bg-primary text-on-primary rounded-full px-6 py-3 font-bold w-full sm:w-auto hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
<span>Konfirmasi Pembayaran</span>
<span class="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</button>
</nav>
<script>
        // Simple timer logic
        let time = 14 * 60 + 59;
        const timerElement = document.getElementById('countdown');
        
        setInterval(() => {
            if (time <= 0) return;
            time--;
            let minutes = Math.floor(time / 60);
            let seconds = time % 60;
            timerElement.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
            
            // Blink red when low
            if (time < 60) {
                timerElement.classList.toggle('opacity-50');
            }
        }, 1000);

        // Simple accordion/selection logic
        function selectPayment(element) {
            // Reset all
            document.querySelectorAll('.glass-panel').forEach(el => {
                if(el.parentElement.classList.contains('flex-col') && el.getAttribute('onclick')) {
                    el.classList.remove('glow-active');
                    el.classList.add('opacity-70', 'border-white/5');
                    
                    const titleText = el.querySelector('.font-body-lg');
                    if(titleText) titleText.classList.remove('text-primary');
                    if(titleText) titleText.classList.add('text-on-surface');

                    const iconContainer = el.querySelector('.w-10.h-10');
                    if(iconContainer) {
                        iconContainer.classList.remove('bg-white/10');
                        iconContainer.classList.add('bg-white/5');
                        iconContainer.children[0].classList.remove('text-primary');
                        iconContainer.children[0].classList.add('text-on-surface-variant');
                    }
                    
                    const checkIcon = el.querySelector('.material-symbols-outlined:last-child');
                    if(checkIcon && checkIcon.getAttribute('data-icon') === 'check_circle') {
                        checkIcon.classList.add('hidden');
                        checkIcon.classList.remove('text-primary');
                        checkIcon.classList.add('text-on-surface-variant');
                    }

                    const details = el.querySelector('.payment-details');
                    if(details) {
                        details.classList.add('hidden');
                        details.parentElement.classList.remove('pb-stack-gap-sm'); // Reset padding if needed
                    }
                }
            });

            // Activate selected
            element.classList.add('glow-active');
            element.classList.remove('opacity-70', 'border-white/5');
            
            const titleText = element.querySelector('.font-body-lg');
            if(titleText) titleText.classList.add('text-primary');
            if(titleText) titleText.classList.remove('text-on-surface');

            const iconContainer = element.querySelector('.w-10.h-10');
            if(iconContainer) {
                iconContainer.classList.add('bg-white/10');
                iconContainer.classList.remove('bg-white/5');
                iconContainer.children[0].classList.add('text-primary');
                iconContainer.children[0].classList.remove('text-on-surface-variant');
            }

            const checkIcon = element.querySelector('.material-symbols-outlined:last-child');
            if(checkIcon && checkIcon.getAttribute('data-icon') === 'check_circle') {
                checkIcon.classList.remove('hidden');
                checkIcon.classList.add('text-primary');
                checkIcon.classList.remove('text-on-surface-variant');
            }

            const details = element.querySelector('.payment-details');
            if(details) {
                details.classList.remove('hidden');
            }
        }
    </script>
</body></html>

<!DOCTYPE html><html class="dark" lang="id"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Booking Success - FutsalPro</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Montserrat:wght@700;800&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "primary-fixed-dim": "#4de082",
                        "on-tertiary-fixed-variant": "#6c3a0f",
                        "on-primary-fixed": "#00210c",
                        "surface-container-lowest": "#09100a",
                        "surface-bright": "#333b34",
                        "secondary": "#adc6ff",
                        "on-secondary-fixed": "#001a42",
                        "tertiary-fixed-dim": "#ffb784",
                        "secondary-fixed": "#d8e2ff",
                        "on-surface": "#dde5da",
                        "error-container": "#93000a",
                        "on-tertiary-container": "#794418",
                        "tertiary-fixed": "#ffdcc6",
                        "secondary-container": "#0566d9",
                        "on-primary": "#003919",
                        "secondary-fixed-dim": "#adc6ff",
                        "on-primary-fixed-variant": "#005227",
                        "primary": "#6bfb9a",
                        "primary-container": "#4ade80",
                        "error": "#ffb4ab",
                        "primary-fixed": "#6dfe9c",
                        "on-tertiary-fixed": "#301400",
                        "on-primary-container": "#005e2d",
                        "tertiary-container": "#ffb47f",
                        "on-surface-variant": "#bccabb",
                        "outline-variant": "#3d4a3e",
                        "background": "#0e150f",
                        "surface-variant": "#2f372f",
                        "on-background": "#dde5da",
                        "on-error-container": "#ffdad6",
                        "surface-tint": "#4de082",
                        "surface-container-low": "#161d17",
                        "outline": "#869486",
                        "surface-container": "#1a211b",
                        "tertiary": "#ffd9c1",
                        "on-tertiary": "#4f2500",
                        "on-error": "#690005",
                        "on-secondary-container": "#e6ecff",
                        "inverse-on-surface": "#2b322b",
                        "surface-dim": "#0e150f",
                        "on-secondary-fixed-variant": "#004395",
                        "inverse-primary": "#006d36",
                        "surface": "#0e150f",
                        "surface-container-highest": "#2f372f",
                        "on-secondary": "#002e6a",
                        "surface-container-high": "#242c25",
                        "inverse-surface": "#dde5da"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-gap-md": "16px",
                        "container-margin": "20px",
                        "gutter": "12px",
                        "stack-gap-sm": "8px",
                        "stack-gap-lg": "24px",
                        "unit": "4px"
                    },
                    "fontFamily": {
                        "body-lg": ["Inter"],
                        "label-sm": ["Inter"],
                        "headline-lg": ["Montserrat"],
                        "headline-lg-mobile": ["Montserrat"],
                        "body-md": ["Inter"],
                        "label-md": ["Inter"],
                        "headline-md": ["Montserrat"],
                        "display-lg": ["Montserrat"]
                    },
                    "fontSize": {
                        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                        "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "500"}],
                        "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "headline-lg-mobile": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                        "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                        "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800"}]
                    }
                }
            }
        }
    </script>
<style>
        .glass-panel {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .success-glow {
            box-shadow: 0 0 30px rgba(107, 251, 154, 0.2);
        }

        @keyframes scaleIn {
            0% { transform: scale(0); opacity: 0; }
            60% { transform: scale(1.1); }
            100% { transform: scale(1); opacity: 1; }
        }

        .animate-scale-in {
            animation: scaleIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }

        @keyframes slideUpFade {
            0% { transform: translateY(20px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
        }

        .animate-slide-up {
            opacity: 0;
            animation: slideUpFade 0.5s ease-out forwards;
        }

        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
    </style>
</head>
<body class="bg-background text-on-background min-h-screen flex flex-col antialiased selection:bg-primary/30 selection:text-primary">
<!-- Content Canvas -->
<main class="flex-grow flex flex-col items-center justify-center px-container-margin py-stack-gap-lg w-full max-w-md mx-auto min-h-screen relative overflow-hidden">
<!-- Background Accents -->
<div class="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
<div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
<!-- Success Animation & Header -->
<div class="flex flex-col items-center text-center mb-stack-gap-lg z-10 w-full">
<div class="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-stack-gap-md animate-scale-in success-glow border border-primary/30">
<span class="material-symbols-outlined text-primary text-[48px]" style="font-variation-settings: 'FILL' 1;">
                    check_circle
                </span>
</div>
<h1 class="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary mb-unit animate-slide-up delay-100">Booking Berhasil!</h1>
<p class="font-body-md text-body-md text-on-surface-variant animate-slide-up delay-100">Lapangamu sudah siap. Persiapkan timmu!</p>
</div>
<!-- E-Ticket Card -->
<div class="glass-panel rounded-xl w-full p-stack-gap-md mb-stack-gap-lg animate-slide-up delay-200 relative overflow-hidden group">
<!-- Ticket Header -->
<div class="flex justify-between items-start border-b border-white/5 pb-stack-gap-sm mb-stack-gap-sm">
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Booking ID</p>
<p class="font-headline-md text-headline-md text-on-surface">INV-00123</p>
</div>
<div class="bg-surface-container-high rounded-full px-3 py-1 flex items-center border border-white/5">
<span class="material-symbols-outlined text-primary text-[16px] mr-1">check_circle</span>
<span class="font-label-sm text-label-sm text-primary">Confirmed</span>
</div>
</div>
<!-- Match Details -->
<div class="grid grid-cols-2 gap-stack-gap-sm mb-stack-gap-md">
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant mb-unit flex items-center">
<span class="material-symbols-outlined text-[16px] mr-1 opacity-70">sports_soccer</span> Lapangan
                    </p>
<p class="font-body-md text-body-md font-semibold text-on-surface">Lapangan 1 (Sintetis)</p>
</div>
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant mb-unit flex items-center">
<span class="material-symbols-outlined text-[16px] mr-1 opacity-70">calendar_month</span> Tanggal
                    </p>
<p class="font-body-md text-body-md font-semibold text-on-surface">24 Okt 2023</p>
</div>
<div class="col-span-2 bg-surface-container/50 rounded-lg p-3 flex items-center justify-between border border-white/5">
<div class="flex items-center">
<span class="material-symbols-outlined text-primary mr-2">schedule</span>
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant">Waktu Main</p>
<p class="font-headline-md text-headline-md text-primary">18:00 - 20:00</p>
</div>
</div>
<div class="text-right">
<p class="font-label-sm text-label-sm text-on-surface-variant">Durasi</p>
<p class="font-body-md text-body-md font-semibold text-on-surface">2 Jam</p>
</div>
</div>
</div>
<!-- QR Code Section -->
<div class="flex flex-col items-center pt-stack-gap-sm border-t border-white/5 border-dashed">
<p class="font-label-sm text-label-sm text-on-surface-variant mb-3 text-center w-full">Tunjukkan QR ini ke resepsionis</p>
<!-- Mock QR Code Box -->
<div class="w-48 h-48 bg-white rounded-lg p-2 flex items-center justify-center relative shadow-[0_0_15px_rgba(255,255,255,0.1)]">
<img alt="QR Code" class="w-full h-full object-contain rounded-sm" data-alt="A clean, high-contrast, black and white QR code graphic, perfectly square, designed for scanning on a mobile screen. The QR code has clear, sharp square modules. It is centered on a pure white background to ensure optimal scanability. The aesthetic is purely functional and technological." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnsO26UnuIUFZyIrwTMrbj8PPDJ0YvjdSM-izVurTQryi0if1KecoavQMzV7UYIYO0v2VkYOoGU-Pg_CfF2nJ3XCSXHcdResjcryzsqfBGPtFgds-KlMVNpBVO58H353YUAdLUYyDT3Doo-vRQ5PGDsH-s86EzT3tpbIyY3oxVtz2uWgo6JO9H6PE1w9Gq1XS2e-amPOxdginOswbX3CJQo0-EqlcgypAuOVDjhhF_pXxTxALYaDGIi7_MVx_AgjuDUvhujZmIAH8">
<!-- Scanning line effect -->
<div class="absolute top-0 left-0 w-full h-[2px] bg-primary/50 shadow-[0_0_8px_rgba(107,251,154,0.8)] animate-[scan_2s_ease-in-out_infinite] pointer-events-none"></div>
</div>
</div>
<!-- Ticket Cutout Details -->
<div class="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-background rounded-full border-r border-white/5"></div>
<div class="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-background rounded-full border-l border-white/5"></div>
</div>
<!-- Action Buttons -->
<div class="w-full flex flex-col gap-stack-gap-sm animate-slide-up delay-300 pb-stack-gap-lg">
<button class="w-full bg-primary hover:bg-primary-fixed-dim text-on-primary font-label-md text-label-md py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 group">
<span class="material-symbols-outlined">dashboard</span>
                Ke Dasbor Saya
            </button>
<button class="w-full bg-transparent border border-secondary text-secondary hover:bg-secondary/10 font-label-md text-label-md py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2">
<span class="material-symbols-outlined">download</span>
                Unduh Tiket
            </button>
</div>
</main>
<style>
        @keyframes scan {
            0% { top: 0; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
        }
    </style>
</body></html>