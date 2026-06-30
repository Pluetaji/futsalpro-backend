< !DOCTYPE html >

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>POS &amp; Kasir Terminal - Elite Pitch</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "surface": "#0e150f",
                        "surface-container-high": "#242c25",
                        "error": "#ffb4ab",
                        "error-container": "#93000a",
                        "on-surface-variant": "#bccabb",
                        "surface-container-lowest": "#09100a",
                        "on-secondary": "#002e6a",
                        "tertiary-container": "#ffb47f",
                        "surface-variant": "#2f372f",
                        "inverse-primary": "#006d36",
                        "on-primary": "#003919",
                        "secondary-container": "#0566d9",
                        "secondary": "#adc6ff",
                        "secondary-fixed": "#d8e2ff",
                        "on-secondary-container": "#e6ecff",
                        "inverse-surface": "#dde5da",
                        "on-error": "#690005",
                        "surface-container": "#1a211b",
                        "primary-container": "#4ade80",
                        "surface-dim": "#0e150f",
                        "on-tertiary-fixed-variant": "#6c3a0f",
                        "on-tertiary-container": "#794418",
                        "on-primary-container": "#005e2d",
                        "tertiary-fixed": "#ffdcc6",
                        "on-surface": "#dde5da",
                        "on-secondary-fixed-variant": "#004395",
                        "on-error-container": "#ffdad6",
                        "surface-bright": "#333b34",
                        "surface-tint": "#4de082",
                        "outline": "#869486",
                        "on-tertiary": "#4f2500",
                        "on-secondary-fixed": "#001a42",
                        "on-background": "#dde5da",
                        "on-primary-fixed": "#00210c",
                        "primary-fixed-dim": "#4de082",
                        "tertiary-fixed-dim": "#ffb784",
                        "tertiary": "#ffd9c1",
                        "primary-fixed": "#6dfe9c",
                        "surface-container-low": "#161d17",
                        "inverse-on-surface": "#2b322b",
                        "background": "#0e150f",
                        "secondary-fixed-dim": "#adc6ff",
                        "surface-container-highest": "#2f372f",
                        "on-primary-fixed-variant": "#005227",
                        "primary": "#6bfb9a",
                        "outline-variant": "#3d4a3e",
                        "on-tertiary-fixed": "#301400"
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
                        "container-margin": "20px",
                        "stack-gap-md": "16px",
                        "stack-gap-lg": "24px",
                        "gutter": "12px"
                    },
                    "fontFamily": {
                        "display-lg": ["Montserrat"],
                        "label-md": ["Inter"],
                        "headline-md": ["Montserrat"],
                        "headline-lg-mobile": ["Montserrat"],
                        "headline-lg": ["Montserrat"],
                        "body-lg": ["Inter"],
                        "label-sm": ["Inter"],
                        "body-md": ["Inter"]
                    },
                    "fontSize": {
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
                        "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "headline-lg-mobile": ["24px", { "lineHeight": "32px", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                        "label-sm": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        /* Custom scrollbar for webkit */
        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        ::-webkit-scrollbar-track {
            background: rgba(47, 55, 47, 0.5); 
        }
        ::-webkit-scrollbar-thumb {
            background: #4ade80; 
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #6bfb9a; 
        }
        
        .neon-glow {
            box-shadow: 0 0 15px rgba(74, 222, 128, 0.3);
        }
        .neon-glow:hover {
            box-shadow: 0 0 25px rgba(107, 251, 154, 0.5);
        }
        
        .glass-panel {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
    </style>
</head>
<body class="bg-surface text-on-surface font-body-md overflow-hidden antialiased">
<div class="flex h-screen w-full">
<!-- SideNavBar Shared Component -->
<nav class="h-screen w-64 fixed left-0 top-0 bg-surface-container border-r border-outline-variant shadow-md flex flex-col h-full py-6 px-4 z-50">
<!-- Header Brand -->
<div class="flex items-center gap-3 mb-8 px-2">
<div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
<span class="material-symbols-outlined text-on-primary" data-icon="sports_soccer">sports_soccer</span>
</div>
<div>
<h1 class="font-headline-md text-headline-md font-bold text-primary">Elite Pitch</h1>
<p class="font-label-sm text-label-sm text-on-surface-variant">Facility Manager</p>
</div>
</div>
<!-- CTA -->
<button class="mb-8 w-full py-3 px-4 bg-primary text-on-primary font-label-md text-label-md rounded-lg flex items-center justify-center gap-2 neon-glow transition-all active:scale-95 duration-100">
<span class="material-symbols-outlined" data-icon="add" style="font-variation-settings: 'FILL' 1;">add</span>
                Book New Session
            </button>
<!-- Navigation Links -->
<div class="flex-1 overflow-y-auto space-y-1">
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span class="font-label-md text-label-md">Dashboard</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="calendar_month">calendar_month</span>
<span class="font-label-md text-label-md">Calendar</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary-container text-on-primary-container font-bold transition-colors duration-200 shadow-[0_0_10px_rgba(74,222,128,0.2)]" href="#">
<span class="material-symbols-outlined" data-icon="point_of_sale" style="font-variation-settings: 'FILL' 1;">point_of_sale</span>
<span class="font-label-md text-label-md">POS &amp; Kasir</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="verified_user">verified_user</span>
<span class="font-label-md text-label-md">Verifikasi DP</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-label-md text-label-md">Inventaris F&amp;B</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="analytics">analytics</span>
<span class="font-label-md text-label-md">Laporan</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200 mt-auto" href="#">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
<span class="font-label-md text-label-md">Pengaturan</span>
</a>
</div>
<!-- User Profile Bottom -->
<div class="mt-4 pt-4 border-t border-outline-variant flex items-center gap-3 px-2">
<img alt="Admin Avatar" class="w-10 h-10 rounded-full object-cover border border-outline" data-alt="A close up professional headshot of an athletic man in a dark sports uniform against a dark grey background with dramatic rim lighting emphasizing a high end modern sporty aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeefcqrzMdju2tGyWTWEzro4EuGi81vPzOo203uGs1Y1DWBSO5aOTswGp4yeY2pKu2fWTGuo-rXfhpARKls6IohYG6cw4WKw2P-4mkm21Lm6kuYd_opVE_x10ATqVVEn5-K9k368qvv_xS9H5nmepXkWT6JOcTHRsVwE1NHekQleTA5H5RFYIS0r-jkfTFoup3iW4vy8DFhEXoJbFZq8pM1PObzn5yuortbiRuzI0qwu5w6cCxrsHr_5NZt8DyiV2_8i-aSl5T2Jk"/>
<div class="flex-1 min-w-0">
<p class="font-label-md text-label-md text-on-surface truncate">Budi Santoso</p>
<p class="font-label-sm text-label-sm text-on-surface-variant truncate">Admin Kasir</p>
</div>
</div>
</nav>
<!-- Main Content Area (Offset by SideNav) -->
<main class="ml-64 flex-1 flex h-screen bg-surface overflow-hidden relative">
<!-- Background Ambient Element -->
<div class="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>
<!-- Left Area: Products Catalog (70%) -->
<div class="w-[70%] h-full flex flex-col pt-6 pb-6 pl-8 pr-4 relative z-10">
<!-- Header & Search -->
<div class="flex justify-between items-center mb-6">
<div>
<h2 class="font-headline-lg text-headline-lg text-on-surface">Katalog Produk</h2>
<p class="font-body-md text-body-md text-on-surface-variant mt-1">Pilih item untuk ditambahkan ke tagihan</p>
</div>
<div class="relative w-72">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" data-icon="search">search</span>
<input class="w-full bg-surface-container-high border-outline-variant text-on-surface rounded-full pl-10 pr-4 py-2 focus:ring-primary focus:border-primary placeholder-on-surface-variant/50 transition-colors" placeholder="Cari nama atau SKU..." type="text"/>
</div>
</div>
<!-- Category Tabs -->
<div class="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
<button class="px-6 py-2 rounded-full bg-primary-container text-on-primary-container font-label-md text-label-md whitespace-nowrap transition-colors">Semua</button>
<button class="px-6 py-2 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-variant border border-outline-variant font-label-md text-label-md whitespace-nowrap transition-colors">Minuman</button>
<button class="px-6 py-2 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-variant border border-outline-variant font-label-md text-label-md whitespace-nowrap transition-colors">Makanan</button>
<button class="px-6 py-2 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-variant border border-outline-variant font-label-md text-label-md whitespace-nowrap transition-colors">Rental</button>
<button class="px-6 py-2 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-variant border border-outline-variant font-label-md text-label-md whitespace-nowrap transition-colors">Lainnya</button>
</div>
<!-- Product Grid -->
<div class="flex-1 overflow-y-auto pr-2">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
<!-- Product Card 1 -->
<div class="bg-surface-container border border-outline-variant rounded-xl p-4 flex flex-col group hover:border-primary/50 transition-colors relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container-high/50 pointer-events-none"></div>
<div class="w-full h-32 rounded-lg bg-surface-container-highest mb-4 flex items-center justify-center relative overflow-hidden">
<span class="material-symbols-outlined text-4xl text-on-surface-variant" data-icon="water_drop">water_drop</span>
</div>
<div class="flex-1 flex flex-col justify-between z-10">
<div>
<span class="inline-block px-2 py-1 bg-surface-variant text-on-surface-variant rounded text-[10px] font-bold uppercase tracking-wider mb-2">Minuman</span>
<h3 class="font-label-md text-label-md text-on-surface line-clamp-2 mb-1">Isotonic Sport Drink 500ml</h3>
</div>
<div class="flex items-end justify-between mt-4">
<span class="font-headline-md text-headline-md text-primary">Rp 15.000</span>
<button class="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors shadow-sm">
<span class="material-symbols-outlined" data-icon="add">add</span>
</button>
</div>
</div>
</div>
<!-- Product Card 2 -->
<div class="bg-surface-container border border-outline-variant rounded-xl p-4 flex flex-col group hover:border-primary/50 transition-colors relative overflow-hidden">
<div class="w-full h-32 rounded-lg bg-surface-container-highest mb-4 flex items-center justify-center relative overflow-hidden">
<span class="material-symbols-outlined text-4xl text-on-surface-variant" data-icon="coffee">coffee</span>
</div>
<div class="flex-1 flex flex-col justify-between z-10">
<div>
<span class="inline-block px-2 py-1 bg-surface-variant text-on-surface-variant rounded text-[10px] font-bold uppercase tracking-wider mb-2">Minuman</span>
<h3 class="font-label-md text-label-md text-on-surface line-clamp-2 mb-1">Kopi Hitam Dingin</h3>
</div>
<div class="flex items-end justify-between mt-4">
<span class="font-headline-md text-headline-md text-primary">Rp 12.000</span>
<button class="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors shadow-sm">
<span class="material-symbols-outlined" data-icon="add">add</span>
</button>
</div>
</div>
</div>
<!-- Product Card 3 -->
<div class="bg-surface-container border border-outline-variant rounded-xl p-4 flex flex-col group hover:border-primary/50 transition-colors relative overflow-hidden">
<div class="w-full h-32 rounded-lg bg-surface-container-highest mb-4 flex items-center justify-center relative overflow-hidden">
<span class="material-symbols-outlined text-4xl text-on-surface-variant" data-icon="local_pizza">local_pizza</span>
</div>
<div class="flex-1 flex flex-col justify-between z-10">
<div>
<span class="inline-block px-2 py-1 bg-surface-variant text-on-surface-variant rounded text-[10px] font-bold uppercase tracking-wider mb-2">Makanan</span>
<h3 class="font-label-md text-label-md text-on-surface line-clamp-2 mb-1">Mie Goreng Spesial + Telur</h3>
</div>
<div class="flex items-end justify-between mt-4">
<span class="font-headline-md text-headline-md text-primary">Rp 20.000</span>
<button class="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors shadow-sm">
<span class="material-symbols-outlined" data-icon="add">add</span>
</button>
</div>
</div>
</div>
<!-- Product Card 4 -->
<div class="bg-surface-container border border-outline-variant rounded-xl p-4 flex flex-col group hover:border-primary/50 transition-colors relative overflow-hidden">
<div class="w-full h-32 rounded-lg bg-surface-container-highest mb-4 flex items-center justify-center relative overflow-hidden">
<span class="material-symbols-outlined text-4xl text-on-surface-variant" data-icon="checkroom">checkroom</span>
</div>
<div class="flex-1 flex flex-col justify-between z-10">
<div>
<span class="inline-block px-2 py-1 bg-surface-variant text-on-surface-variant rounded text-[10px] font-bold uppercase tracking-wider mb-2">Rental</span>
<h3 class="font-label-md text-label-md text-on-surface line-clamp-2 mb-1">Sewa Rompi Tim (12 pcs)</h3>
</div>
<div class="flex items-end justify-between mt-4">
<span class="font-headline-md text-headline-md text-primary">Rp 50.000</span>
<button class="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors shadow-sm">
<span class="material-symbols-outlined" data-icon="add">add</span>
</button>
</div>
</div>
</div>
<!-- Product Card 5 -->
<div class="bg-surface-container border border-outline-variant rounded-xl p-4 flex flex-col group hover:border-primary/50 transition-colors relative overflow-hidden">
<div class="w-full h-32 rounded-lg bg-surface-container-highest mb-4 flex items-center justify-center relative overflow-hidden">
<span class="material-symbols-outlined text-4xl text-on-surface-variant" data-icon="sports_soccer">sports_soccer</span>
</div>
<div class="flex-1 flex flex-col justify-between z-10">
<div>
<span class="inline-block px-2 py-1 bg-surface-variant text-on-surface-variant rounded text-[10px] font-bold uppercase tracking-wider mb-2">Rental</span>
<h3 class="font-label-md text-label-md text-on-surface line-clamp-2 mb-1">Bola Ekstra (Pro Match)</h3>
</div>
<div class="flex items-end justify-between mt-4">
<span class="font-headline-md text-headline-md text-primary">Rp 25.000</span>
<button class="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors shadow-sm">
<span class="material-symbols-outlined" data-icon="add">add</span>
</button>
</div>
</div>
</div>
</div>
</div>
</div>
<!-- Right Area: Cart & Checkout (30%) -->
<div class="w-[30%] h-full bg-surface-container-low border-l border-outline-variant flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.5)] relative z-20">
<!-- Tagihan Aktif Dropdown -->
<div class="p-6 border-b border-outline-variant bg-surface-container-high relative">
<label class="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase tracking-wider">Pilih Tagihan Aktif</label>
<div class="relative">
<select class="w-full bg-surface border-outline-variant text-on-surface rounded-lg py-3 pl-4 pr-10 appearance-none focus:ring-primary focus:border-primary font-label-md text-label-md cursor-pointer">
<option>Lapangan 1 - Tim Garuda (20:00 - 22:00)</option>
<option>Lapangan 2 - FC Pelita (20:00 - 21:00)</option>
<option>Pembelian Langsung (Tanpa Lapangan)</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" data-icon="arrow_drop_down">arrow_drop_down</span>
</div>
</div>
<!-- Selected Items List -->
<div class="flex-1 overflow-y-auto p-6 space-y-4">
<!-- Item 1 (Lapangan - Usually locked/fixed) -->
<div class="bg-surface rounded-lg p-3 border border-outline-variant flex items-center gap-3">
<div class="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
<span class="material-symbols-outlined text-primary" data-icon="sports_soccer">sports_soccer</span>
</div>
<div class="flex-1 min-w-0">
<h4 class="font-label-md text-label-md text-on-surface truncate">Sewa Lapangan 1 (2 Jam)</h4>
<p class="font-body-md text-body-md text-on-surface-variant mt-0.5">Rp 300.000</p>
</div>
<div class="text-right">
<span class="inline-block px-2 py-0.5 bg-surface-variant text-on-surface-variant rounded text-[10px] font-bold uppercase">Locked</span>
</div>
</div>
<!-- Item 2 (Kantin) -->
<div class="bg-surface rounded-lg p-3 border border-outline-variant flex items-start gap-3 group hover:border-outline transition-colors">
<div class="w-10 h-10 rounded bg-surface-container-highest flex items-center justify-center flex-shrink-0">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="water_drop">water_drop</span>
</div>
<div class="flex-1 min-w-0 pt-0.5">
<h4 class="font-label-md text-label-md text-on-surface truncate">Isotonic Sport Drink</h4>
<div class="flex items-center justify-between mt-2">
<div class="flex items-center gap-3 bg-surface-container-highest rounded-full px-2 py-1">
<button class="w-6 h-6 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant transition-colors"><span class="material-symbols-outlined text-[16px]" data-icon="remove">remove</span></button>
<span class="font-label-md text-label-md w-4 text-center">2</span>
<button class="w-6 h-6 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant transition-colors"><span class="material-symbols-outlined text-[16px]" data-icon="add">add</span></button>
</div>
<span class="font-label-md text-label-md text-on-surface">Rp 30.000</span>
</div>
</div>
</div>
</div>
<!-- Billing Summary & Checkout -->
<div class="bg-surface-container p-6 border-t border-outline-variant mt-auto">
<div class="space-y-3 mb-6">
<div class="flex justify-between items-center text-on-surface-variant">
<span class="font-body-md text-body-md">Biaya Lapangan</span>
<span class="font-label-md text-label-md">Rp 300.000</span>
</div>
<div class="flex justify-between items-center text-error">
<span class="font-body-md text-body-md flex items-center gap-1"><span class="material-symbols-outlined text-[16px]" data-icon="info">info</span> DP Dibayar</span>
<span class="font-label-md text-label-md">-Rp 150.000</span>
</div>
<div class="flex justify-between items-center text-on-surface-variant pb-3 border-b border-outline-variant/50">
<span class="font-body-md text-body-md">Tambahan Kantin</span>
<span class="font-label-md text-label-md">Rp 30.000</span>
</div>
<div class="flex justify-between items-end pt-2">
<span class="font-label-md text-label-md text-on-surface uppercase tracking-wider">Total Pembayaran</span>
<span class="font-display-lg text-display-lg text-primary neon-glow-text leading-none">Rp 180.000</span>
</div>
</div>
<button class="w-full py-4 bg-primary text-on-primary font-headline-md text-headline-md rounded-xl hover:bg-primary-fixed transition-colors neon-glow flex items-center justify-center gap-3">
<span class="material-symbols-outlined text-3xl" data-icon="payments">payments</span>
                        Bayar Tunai &amp; Cetak
                    </button>
<div class="grid grid-cols-2 gap-3 mt-3">
<button class="py-3 border border-primary text-primary font-label-md text-label-md rounded-lg hover:bg-primary/10 transition-colors flex items-center justify-center gap-2">
<span class="material-symbols-outlined" data-icon="qr_code_scanner">qr_code_scanner</span>
                            QRIS / Transfer
                        </button>
<button class="py-3 border border-outline-variant text-on-surface-variant font-label-md text-label-md rounded-lg hover:bg-surface-variant transition-colors flex items-center justify-center gap-2">
<span class="material-symbols-outlined" data-icon="receipt_long">receipt_long</span>
                            Simpan Draft
                        </button>
</div>
</div>
</div>
</main>
</div>
</body></html>

<!DOCTYPE html >

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Verifikasi Pembayaran - ProFutsal Admin</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Montserrat:wght@700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "surface-container": "#1a211b",
                      "on-primary-fixed-variant": "#005227",
                      "surface": "#0e150f",
                      "outline-variant": "#3d4a3e",
                      "on-secondary-fixed": "#001a42",
                      "on-primary-container": "#005e2d",
                      "on-error": "#690005",
                      "surface-variant": "#2f372f",
                      "error-container": "#93000a",
                      "error": "#ffb4ab",
                      "tertiary-fixed-dim": "#ffb784",
                      "primary-fixed-dim": "#4de082",
                      "on-secondary": "#002e6a",
                      "secondary-container": "#0566d9",
                      "secondary-fixed": "#d8e2ff",
                      "inverse-on-surface": "#2b322b",
                      "surface-container-high": "#242c25",
                      "surface-bright": "#333b34",
                      "outline": "#869486",
                      "on-surface": "#dde5da",
                      "secondary": "#adc6ff",
                      "primary-fixed": "#6dfe9c",
                      "inverse-surface": "#dde5da",
                      "on-primary": "#003919",
                      "background": "#0e150f",
                      "primary": "#6bfb9a",
                      "on-surface-variant": "#bccabb",
                      "tertiary": "#ffd9c1",
                      "on-tertiary-fixed-variant": "#6c3a0f",
                      "inverse-primary": "#006d36",
                      "surface-container-lowest": "#09100a",
                      "on-primary-fixed": "#00210c",
                      "secondary-fixed-dim": "#adc6ff",
                      "on-tertiary-container": "#794418",
                      "on-tertiary-fixed": "#301400",
                      "surface-container-highest": "#2f372f",
                      "on-error-container": "#ffdad6",
                      "tertiary-fixed": "#ffdcc6",
                      "surface-tint": "#4de082",
                      "on-tertiary": "#4f2500",
                      "surface-container-low": "#161d17",
                      "primary-container": "#4ade80",
                      "on-secondary-fixed-variant": "#004395",
                      "surface-dim": "#0e150f",
                      "tertiary-container": "#ffb47f",
                      "on-secondary-container": "#e6ecff",
                      "on-background": "#dde5da"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "stack-gap-lg": "24px",
                      "stack-gap-sm": "8px",
                      "stack-gap-md": "16px",
                      "unit": "4px",
                      "container-margin": "20px",
                      "gutter": "12px"
              },
              "fontFamily": {
                      "headline-md": [
                              "Montserrat"
                      ],
                      "headline-lg-mobile": [
                              "Montserrat"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "display-lg": [
                              "Montserrat"
                      ],
                      "headline-lg": [
                              "Montserrat"
                      ],
                      "label-sm": [
                              "Inter"
                      ],
                      "label-md": [
                              "Inter"
                      ],
                      "body-md": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-lg-mobile": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-lg": [
                              "18px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "400"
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
                      "label-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-md": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ]
              }
      },
          },
        }
      </script>
<style>
        /* Custom scrollbar for webkit */
        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        ::-webkit-scrollbar-track {
            background: rgba(30, 41, 59, 0.5);
        }
        ::-webkit-scrollbar-thumb {
            background: rgba(100, 116, 139, 0.5);
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: rgba(148, 163, 184, 0.8);
        }
        
        .glass-panel {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
    </style>
</head>
<body class="bg-[#0F172A] text-on-surface font-body-md min-h-screen flex overflow-hidden">
<!-- SideNavBar -->
<nav class="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low dark:bg-surface-container-low border-r border-outline-variant flex-col py-stack-gap-lg px-stack-gap-md z-50">
<!-- Brand -->
<div class="flex items-center gap-3 mb-10 px-4">
<div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold shadow-[0_0_15px_rgba(74,222,128,0.3)]">
<span class="material-symbols-outlined" data-icon="sports_soccer">sports_soccer</span>
</div>
<div>
<h1 class="font-headline-md text-headline-md font-bold text-primary tracking-tight">ProFutsal</h1>
<p class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Elite Management</p>
</div>
</div>
<!-- Navigation Links -->
<div class="flex flex-col gap-2 flex-grow">
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md active:scale-95 duration-150" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
                Dashboard
            </a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md active:scale-95 duration-150" href="#">
<span class="material-symbols-outlined" data-icon="calendar_month">calendar_month</span>
                Calendar
            </a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md active:scale-95 duration-150" href="#">
<span class="material-symbols-outlined" data-icon="point_of_sale">point_of_sale</span>
                POS
            </a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-primary font-bold border-r-4 border-primary bg-primary-container/10 font-label-md text-label-md active:scale-95 duration-150 relative" href="#">
<span class="material-symbols-outlined" data-icon="verified_user">verified_user</span>
                DP Verification
                <span class="absolute right-4 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md active:scale-95 duration-150" href="#">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
                F&amp;B Inventory
            </a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md active:scale-95 duration-150" href="#">
<span class="material-symbols-outlined" data-icon="assessment">assessment</span>
                Reports
            </a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md active:scale-95 duration-150 mt-auto" href="#">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
                Settings
            </a>
</div>
</nav>
<!-- Main Content Area -->
<main class="flex-1 ml-0 md:ml-64 flex flex-col h-screen relative">
<!-- TopNavBar -->
<header class="fixed top-0 right-0 w-full md:w-[calc(100%-16rem)] z-40 bg-surface/70 backdrop-blur-xl border-b border-outline-variant shadow-sm flex justify-between items-center px-container-margin h-16">
<div class="flex items-center gap-4">
<button class="md:hidden text-on-surface-variant hover:text-primary transition-all">
<span class="material-symbols-outlined" data-icon="menu">menu</span>
</button>
<div class="hidden md:block">
<h2 class="font-headline-md text-headline-md text-on-surface tracking-tight">Verifikasi Pembayaran</h2>
</div>
</div>
<!-- Search Bar (on_left in design, but pushing to right for balance with title) -->
<div class="flex-1 max-w-md mx-4 hidden md:block">
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
<input class="w-full bg-[#1E293B] border border-outline-variant rounded-full py-2 pl-10 pr-4 text-on-surface font-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-on-surface-variant/50" placeholder="Cari ID Booking atau Tim..." type="text"/>
</div>
</div>
<div class="flex items-center gap-4">
<button class="text-on-surface-variant hover:text-primary transition-all active:opacity-80 relative">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
<span class="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border border-surface"></span>
</button>
<button class="text-on-surface-variant hover:text-primary transition-all active:opacity-80">
<span class="material-symbols-outlined" data-icon="help">help</span>
</button>
<div class="w-8 h-8 rounded-full overflow-hidden border border-outline-variant ml-2 cursor-pointer hover:border-primary transition-colors">
<img alt="Admin Profile" class="w-full h-full object-cover" data-alt="A close up, cinematic portrait of a professional futsal arena manager. High contrast lighting highlighting focused features. Urban sports management aesthetic, deep dark shadows with a subtle neon green rim light. The subject looks confident and organized, reflecting an elite technological environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDmDcKcZtNymBazCkNteZboPpXsnhDWnwOc0YyH_0799Fdbc2JZCn6HOfDS3Hqja6wTF79RmavNH_n1HIk2iFlDViU3H6U-sl04OmAgRUH7pEH9P6jfSLmEe2Mnc4P38TKiyHCTbpHm-B8y-MdvNvviQMeIHbqYS4Di86IYrP9t2prsc3YAFnjy_iFim-nsZc97qFxx4Rxj9VAAHm3a5qC4yru3ZUmNF4T4Cbsa-FHBU1dCjshPc2oAbu9PfVH2195B9AB0VbWfc8"/>
</div>
</div>
</header>
<!-- Content Split Layout -->
<div class="flex flex-col lg:flex-row flex-1 mt-16 p-container-margin gap-container-margin overflow-hidden h-[calc(100vh-4rem)]">
<!-- Left Panel (60%) - Pending DP Data Table -->
<section class="lg:w-3/5 flex flex-col h-full glass-panel rounded-xl overflow-hidden flex-shrink-0">
<div class="p-5 border-b border-outline-variant flex justify-between items-center bg-[#1E293B]/50">
<div>
<h3 class="font-headline-md text-lg font-bold text-on-surface flex items-center gap-2">
<span class="material-symbols-outlined text-primary" data-icon="pending_actions">pending_actions</span>
                            Pending DP
                        </h3>
<p class="font-label-sm text-label-sm text-on-surface-variant mt-1">Antrean verifikasi bukti transfer masuk.</p>
</div>
<div class="flex gap-2">
<span class="bg-primary/20 text-primary font-label-sm px-2 py-1 rounded border border-primary/30">3 Pending</span>
</div>
</div>
<div class="flex-1 overflow-y-auto">
<table class="w-full text-left border-collapse">
<thead class="sticky top-0 bg-[#1E293B] border-b border-outline-variant z-10 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
<tr>
<th class="py-4 px-5 font-semibold">ID Booking</th>
<th class="py-4 px-5 font-semibold">Tim</th>
<th class="py-4 px-5 font-semibold">Lapangan</th>
<th class="py-4 px-5 font-semibold">Waktu Upload</th>
<th class="py-4 px-5 font-semibold text-right">Status</th>
</tr>
</thead>
<tbody class="font-body-md divide-y divide-outline-variant/50">
<!-- Active Row -->
<tr class="bg-primary/5 hover:bg-primary/10 cursor-pointer transition-colors relative group">
<td class="py-4 px-5 relative">
<div class="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-[0_0_8px_rgba(74,222,128,0.5)]"></div>
<span class="font-mono text-on-surface font-semibold">#BK-8892</span>
</td>
<td class="py-4 px-5">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded bg-surface flex items-center justify-center text-primary border border-outline-variant">
<span class="material-symbols-outlined text-sm" data-icon="shield">shield</span>
</div>
<span class="text-on-surface font-medium">Tim Garuda</span>
</div>
</td>
<td class="py-4 px-5">
<span class="bg-[#1E293B] px-2 py-1 rounded text-on-surface-variant font-label-sm border border-outline-variant">Lap 1 (Vinyl)</span>
</td>
<td class="py-4 px-5 text-on-surface-variant">10:30 WIB</td>
<td class="py-4 px-5 text-right">
<span class="inline-flex items-center gap-1 text-tertiary-fixed-dim font-label-sm bg-tertiary-fixed-dim/10 px-2 py-1 rounded">
<span class="material-symbols-outlined text-[14px]" data-icon="schedule">schedule</span>
                                        Menunggu
                                    </span>
</td>
</tr>
<!-- Inactive Row 1 -->
<tr class="hover:bg-[#1E293B]/80 cursor-pointer transition-colors">
<td class="py-4 px-5">
<span class="font-mono text-on-surface-variant">#BK-8891</span>
</td>
<td class="py-4 px-5">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded bg-surface flex items-center justify-center text-on-surface-variant border border-outline-variant">
<span class="material-symbols-outlined text-sm" data-icon="shield">shield</span>
</div>
<span class="text-on-surface-variant group-hover:text-on-surface transition-colors">FC Jakarta</span>
</div>
</td>
<td class="py-4 px-5">
<span class="bg-[#1E293B] px-2 py-1 rounded text-on-surface-variant font-label-sm border border-outline-variant">Lap 2 (Sintetis)</span>
</td>
<td class="py-4 px-5 text-on-surface-variant">11:15 WIB</td>
<td class="py-4 px-5 text-right">
<span class="inline-flex items-center gap-1 text-tertiary-fixed-dim font-label-sm bg-tertiary-fixed-dim/10 px-2 py-1 rounded">
<span class="material-symbols-outlined text-[14px]" data-icon="schedule">schedule</span>
                                        Menunggu
                                    </span>
</td>
</tr>
<!-- Inactive Row 2 -->
<tr class="hover:bg-[#1E293B]/80 cursor-pointer transition-colors">
<td class="py-4 px-5">
<span class="font-mono text-on-surface-variant">#BK-8885</span>
</td>
<td class="py-4 px-5">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded bg-surface flex items-center justify-center text-on-surface-variant border border-outline-variant">
<span class="material-symbols-outlined text-sm" data-icon="shield">shield</span>
</div>
<span class="text-on-surface-variant group-hover:text-on-surface transition-colors">Banteng FC</span>
</div>
</td>
<td class="py-4 px-5">
<span class="bg-[#1E293B] px-2 py-1 rounded text-on-surface-variant font-label-sm border border-outline-variant">Lap 1 (Vinyl)</span>
</td>
<td class="py-4 px-5 text-on-surface-variant">09:05 WIB</td>
<td class="py-4 px-5 text-right">
<span class="inline-flex items-center gap-1 text-tertiary-fixed-dim font-label-sm bg-tertiary-fixed-dim/10 px-2 py-1 rounded">
<span class="material-symbols-outlined text-[14px]" data-icon="schedule">schedule</span>
                                        Menunggu
                                    </span>
</td>
</tr>
</tbody>
</table>
</div>
</section>
<!-- Right Panel (40%) - Preview Bukti Transfer -->
<section class="lg:w-2/5 flex flex-col h-full glass-panel rounded-xl overflow-hidden flex-shrink-0 relative">
<div class="p-5 border-b border-outline-variant bg-[#1E293B]/50 flex justify-between items-center">
<h3 class="font-headline-md text-lg font-bold text-on-surface">Preview Bukti Transfer</h3>
<span class="font-mono text-sm text-primary">#BK-8892</span>
</div>
<!-- Receipt Image Area -->
<div class="flex-1 p-6 flex flex-col items-center justify-center bg-surface/50 relative overflow-hidden group">
<!-- Subtle background glow -->
<div class="absolute inset-0 bg-primary/5 blur-[100px] pointer-events-none"></div>
<div class="w-full max-w-sm aspect-[3/4] rounded-lg border-2 border-outline-variant overflow-hidden relative shadow-2xl transition-transform duration-300 group-hover:scale-[1.02]">
<img alt="Bukti Transfer" class="w-full h-full object-cover" data-alt="A high-resolution, perfectly lit, top-down photograph of a mobile banking transfer receipt displayed on a sleek smartphone screen. The phone is resting on a dark, matte carbon-fiber surface. The receipt on the screen shows clear transaction details with a subtle green checkmark indicating success. The overall lighting is moody and technological, with a cool cyan and neon green ambient glow reflecting off the screen, fitting a premium sports booking platform." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxD3PyLQurZqXGOD8pzANocpD1yThfmhztUXRTyHF3gT7bIIPT09ptpYZpKKuYwzIHtl23rtMWkK9xwE-4kih1t-djGwXuFYt7PHtlWKhIhQycejacUi1DZaoDyhGvzAsgUZ3ftBAhXA8J-fxVLyQkGchuAVGcrImLPQXG54hov9NICoPqD799XSMCuwTlnAWboIoGk1mAGTzM1Ff5qlWwA5Ww2sKm0kZcpDZ7-3MerJb5dW4xl8LqKG6j8PrXyXxDKESSE0GLnfA"/>
<!-- Overlay zoom hint -->
<div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
<div class="bg-surface/80 backdrop-blur rounded-full p-3 text-on-surface">
<span class="material-symbols-outlined" data-icon="zoom_in">zoom_in</span>
</div>
</div>
</div>
<!-- Transaction Details Summary -->
<div class="w-full max-w-sm mt-6 p-4 rounded-lg bg-[#1E293B] border border-outline-variant flex flex-col gap-2">
<div class="flex justify-between items-center text-sm">
<span class="text-on-surface-variant font-label-sm">Nominal DP</span>
<span class="text-on-surface font-headline-md text-lg text-primary">Rp 150.000</span>
</div>
<div class="flex justify-between items-center text-sm">
<span class="text-on-surface-variant font-label-sm">Bank Pengirim</span>
<span class="text-on-surface font-medium">BCA - A/n Budi Santoso</span>
</div>
</div>
</div>
<!-- Action Buttons Area -->
<div class="p-5 border-t border-outline-variant bg-[#1E293B]/80 backdrop-blur flex gap-4 mt-auto sticky bottom-0">
<button class="flex-1 py-3 px-4 rounded-lg border-2 border-error text-error font-label-md font-bold hover:bg-error/10 transition-colors focus:ring-2 focus:ring-error focus:outline-none flex items-center justify-center gap-2 group">
<span class="material-symbols-outlined group-hover:scale-110 transition-transform" data-icon="close">close</span>
                        Tolak Bukti
                    </button>
<button class="flex-[2] py-3 px-4 rounded-lg bg-primary text-black font-label-md font-extrabold hover:bg-primary/90 transition-all focus:ring-4 focus:ring-primary/50 focus:outline-none shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_30px_rgba(74,222,128,0.5)] flex items-center justify-center gap-2 group">
<span class="material-symbols-outlined group-hover:scale-110 transition-transform" data-icon="check_circle">check_circle</span>
                        Terima &amp; Lunas
                    </button>
</div>
</section>
</div>
</main>
</body></html>

<!DOCTYPE html >

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Manajemen Inventaris - Elite Pitch</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Montserrat:wght@700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "surface": "#0e150f",
                    "surface-container-high": "#242c25",
                    "error": "#ffb4ab",
                    "error-container": "#93000a",
                    "on-surface-variant": "#bccabb",
                    "surface-container-lowest": "#09100a",
                    "on-secondary": "#002e6a",
                    "tertiary-container": "#ffb47f",
                    "surface-variant": "#2f372f",
                    "inverse-primary": "#006d36",
                    "on-primary": "#003919",
                    "secondary-container": "#0566d9",
                    "secondary": "#adc6ff",
                    "secondary-fixed": "#d8e2ff",
                    "on-secondary-container": "#e6ecff",
                    "inverse-surface": "#dde5da",
                    "on-error": "#690005",
                    "surface-container": "#1a211b",
                    "primary-container": "#4ade80",
                    "surface-dim": "#0e150f",
                    "on-tertiary-fixed-variant": "#6c3a0f",
                    "on-tertiary-container": "#794418",
                    "on-primary-container": "#005e2d",
                    "tertiary-fixed": "#ffdcc6",
                    "on-surface": "#dde5da",
                    "on-secondary-fixed-variant": "#004395",
                    "on-error-container": "#ffdad6",
                    "surface-bright": "#333b34",
                    "surface-tint": "#4de082",
                    "outline": "#869486",
                    "on-tertiary": "#4f2500",
                    "on-secondary-fixed": "#001a42",
                    "on-background": "#dde5da",
                    "on-primary-fixed": "#00210c",
                    "primary-fixed-dim": "#4de082",
                    "tertiary-fixed-dim": "#ffb784",
                    "tertiary": "#ffd9c1",
                    "primary-fixed": "#6dfe9c",
                    "surface-container-low": "#161d17",
                    "inverse-on-surface": "#2b322b",
                    "background": "#0e150f",
                    "secondary-fixed-dim": "#adc6ff",
                    "surface-container-highest": "#2f372f",
                    "on-primary-fixed-variant": "#005227",
                    "primary": "#6bfb9a",
                    "outline-variant": "#3d4a3e",
                    "on-tertiary-fixed": "#301400"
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
                    "container-margin": "20px",
                    "stack-gap-md": "16px",
                    "stack-gap-lg": "24px",
                    "gutter": "12px"
            },
            "fontFamily": {
                    "display-lg": ["Montserrat"],
                    "label-md": ["Inter"],
                    "headline-md": ["Montserrat"],
                    "headline-lg-mobile": ["Montserrat"],
                    "headline-lg": ["Montserrat"],
                    "body-lg": ["Inter"],
                    "label-sm": ["Inter"],
                    "body-md": ["Inter"]
            },
            "fontSize": {
                    "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800"}],
                    "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                    "headline-lg-mobile": ["24px", {"lineHeight": "32px", "fontWeight": "700"}],
                    "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "500"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}]
            }
          },
        },
      }
    </script>
<style>
        body { background-color: #0F172A; } /* Dark Slate Base Level 0 */
        .glass-panel { background: rgba(30, 41, 59, 0.7); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.05); }
        .neon-glow { box-shadow: 0 0 15px rgba(107, 251, 154, 0.3); }
        .neon-border-focus:focus-within { box-shadow: 0 0 10px rgba(107, 251, 154, 0.4); border-color: #6bfb9a; }
    </style>
</head>
<body class="text-on-surface font-body-md min-h-screen flex antialiased">
<!-- SideNavBar -->
<nav class="bg-surface-container dark:bg-surface-container h-screen w-64 fixed left-0 top-0 border-r border-outline-variant dark:border-outline-variant shadow-md flex flex-col h-full py-6 px-4 z-50">
<div class="mb-10 flex items-center gap-4 px-2">
<img class="w-12 h-12 rounded-full border border-primary-container object-cover" data-alt="A polished, modern avatar for a sports facility admin. The avatar features a sleek, abstract geometric representation of a person with glowing neon green accents against a dark navy background. The style is professional, high-energy, and suitable for a premium sports management dashboard." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxFkNxrZ6ahwZfOJ-jsuujz1kyMQxbbEuVIBRerhDTSS8rO-5Phhw2wy-yOEFoYtyomLRzIu_Vy9Jtz7mXC4fNoqQ4l8nmVzpn8tyg72oQxw2kifC1X-6l_YKvuxafDlHwHBTXS1K9i_m9DePVlOyUCk--EZg_RHhYNNwNzeEx85ANg-DjxZblfghU28hO5iLyt1rZTIuZRqOsIW-XAL93_R_YPGQ3aKf9I3UfQthIRLUQzIDhmrJY-9mYYn1gSKq81lJ5CDiN6Sg"/>
<div>
<h2 class="font-headline-md text-headline-md font-bold text-primary dark:text-primary tracking-tight">Elite Pitch</h2>
<p class="font-label-sm text-label-sm text-on-surface-variant">Facility Manager</p>
</div>
</div>
<div class="flex-1 overflow-y-auto space-y-2 pr-2">
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200 active:scale-95 duration-100" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-label-md text-label-md">Dashboard</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200 active:scale-95 duration-100" href="#">
<span class="material-symbols-outlined">calendar_month</span>
<span class="font-label-md text-label-md">Calendar</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200 active:scale-95 duration-100" href="#">
<span class="material-symbols-outlined">point_of_sale</span>
<span class="font-label-md text-label-md">POS &amp; Kasir</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200 active:scale-95 duration-100" href="#">
<span class="material-symbols-outlined">verified_user</span>
<span class="font-label-md text-label-md">Verifikasi DP</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 bg-primary-container text-on-primary-container rounded-lg font-bold transition-colors duration-200 active:scale-95 duration-100" href="#">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-md text-label-md">Inventaris F&amp;B</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200 active:scale-95 duration-100" href="#">
<span class="material-symbols-outlined">analytics</span>
<span class="font-label-md text-label-md">Laporan</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-200 active:scale-95 duration-100" href="#">
<span class="material-symbols-outlined">settings</span>
<span class="font-label-md text-label-md">Pengaturan</span>
</a>
</div>
<div class="pt-6 mt-4 border-t border-outline-variant">
<button class="w-full bg-primary text-[#0F172A] font-label-md text-label-md py-3 rounded-lg font-bold neon-glow hover:bg-primary-fixed-dim transition-colors active:scale-95 duration-100">
                Book New Session
            </button>
</div>
</nav>
<!-- Main Content Area -->
<div class="ml-64 w-full flex flex-col">
<!-- TopNavBar -->
<header class="bg-surface/70 dark:bg-surface/70 backdrop-blur-xl fixed top-0 right-0 w-[calc(100%-16rem)] z-40 border-b border-outline-variant dark:border-outline-variant flex justify-between items-center h-16 px-8">
<div class="flex items-center bg-surface-container-high rounded-full px-4 py-2 w-96 neon-border-focus transition-all duration-300">
<span class="material-symbols-outlined text-on-surface-variant mr-2">search</span>
<input class="bg-transparent border-none outline-none focus:ring-0 text-on-surface w-full font-body-md text-body-md placeholder:text-on-surface-variant" placeholder="Search inventory..." type="text"/>
</div>
<div class="flex items-center gap-6">
<button class="text-on-surface-variant hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-full p-1 relative">
<span class="material-symbols-outlined">notifications</span>
<span class="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
</button>
<button class="text-on-surface-variant hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-full p-1">
<span class="material-symbols-outlined">help</span>
</button>
<div class="flex items-center gap-3 pl-6 border-l border-outline-variant cursor-pointer group">
<img alt="Admin profile picture" class="w-8 h-8 rounded-full border border-outline-variant group-hover:border-primary transition-colors object-cover" data-alt="A small circular profile picture for an administrative user. Similar to the main avatar, it features a stylized, neon-lit digital aesthetic with sharp, modern lines on a dark background, reflecting a premium sports tech platform." src="https://lh3.googleusercontent.com/aida-public/AB6AXuApC799kFP-S2gJJv0F_8ckWZP1KI4ruk-piAR5OlGYbMkY1jKlAw-vpYSA1CO2QpePj5w2NZFli0sDVW22FjEtRLaYpRfp9rWaqu3iu2klGgG5JGK_9zRX1bIpS2bB2L3JWUMy6Q_DatKsz6AiTz8zb7d4CdsMeeu_HnO7Dcb20d9N_KqeTIs_BexWV1weVSQFnyTTgYrmcbwuD4h2nvqiLyHqgQLSj2n5qHaDmyjIAHTIK0SBcqj2lR3ORr7H8abo155YI2USjHg"/>
<span class="font-label-md text-label-md text-on-surface-variant group-hover:text-primary transition-colors">Admin Profile</span>
<span class="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">arrow_drop_down</span>
</div>
</div>
</header>
<!-- Main Workspace -->
<main class="mt-16 p-8 flex-1 overflow-y-auto">
<!-- Page Header -->
<div class="flex justify-between items-end mb-8">
<div>
<h1 class="font-headline-lg text-headline-lg text-primary tracking-tight mb-2">Manajemen Inventaris</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Kelola stok makanan, minuman, dan perlengkapan rental Futsal.</p>
</div>
<div class="flex items-center gap-4">
<div class="relative">
<select class="appearance-none bg-surface-container-high border border-outline-variant rounded-lg py-2 pl-4 pr-10 font-label-md text-label-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer">
<option>Semua Kategori</option>
<option>F&amp;B (Food &amp; Beverage)</option>
<option>Rental Peralatan</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">filter_list</span>
</div>
<button class="flex items-center gap-2 bg-primary text-[#0F172A] px-6 py-2 rounded-lg font-label-md text-label-md font-bold neon-glow hover:bg-primary-fixed-dim transition-colors active:scale-95 duration-100">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">add</span>
                        Tambah Item
                    </button>
</div>
</div>
<!-- Inventory Data Table (Bento Style Card) -->
<div class="glass-panel rounded-xl overflow-hidden shadow-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-highest border-b border-outline-variant">
<th class="py-4 px-6 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Ikon/Gambar</th>
<th class="py-4 px-6 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Nama Item</th>
<th class="py-4 px-6 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Kategori</th>
<th class="py-4 px-6 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Harga Jual</th>
<th class="py-4 px-6 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
<th class="py-4 px-6 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Aksi</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant/50">
<!-- Row 1 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-4 px-6">
<div class="w-12 h-12 rounded bg-surface-container-highest flex items-center justify-center border border-outline-variant">
<span class="material-symbols-outlined text-on-surface-variant">water_drop</span>
</div>
</td>
<td class="py-4 px-6 font-body-lg text-body-lg font-semibold text-on-surface">Mineral Water</td>
<td class="py-4 px-6">
<span class="bg-surface-variant text-on-surface font-label-sm text-label-sm px-3 py-1 rounded-full">F&amp;B</span>
</td>
<td class="py-4 px-6 font-body-md text-body-md text-primary font-medium">Rp 5.000</td>
<td class="py-4 px-6">
<span class="inline-flex items-center gap-1.5 bg-primary-container/10 text-primary-container border border-primary-container/30 px-3 py-1 rounded-full font-label-sm text-label-sm">
<span class="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_5px_rgba(74,222,128,0.8)]"></span>
                                    Tersedia
                                </span>
</td>
<td class="py-4 px-6 text-right">
<div class="flex justify-end gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
<button class="p-2 rounded hover:bg-secondary-container/20 text-on-surface-variant hover:text-secondary-fixed transition-colors">
<span class="material-symbols-outlined text-lg">edit</span>
</button>
<button class="p-2 rounded hover:bg-error-container/20 text-on-surface-variant hover:text-error transition-colors">
<span class="material-symbols-outlined text-lg">delete</span>
</button>
</div>
</td>
</tr>
<!-- Row 2 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="py-4 px-6">
<div class="w-12 h-12 rounded bg-surface-container-highest flex items-center justify-center border border-outline-variant">
<span class="material-symbols-outlined text-on-surface-variant">sports_bar</span>
</div>
</td>
<td class="py-4 px-6 font-body-lg text-body-lg font-semibold text-on-surface">Isotonic Drink</td>
<td class="py-4 px-6">
<span class="bg-surface-variant text-on-surface font-label-sm text-label-sm px-3 py-1 rounded-full">F&amp;B</span>
</td>
<td class="py-4 px-6 font-body-md text-body-md text-primary font-medium">Rp 10.000</td>
<td class="py-4 px-6">
<span class="inline-flex items-center gap-1.5 bg-primary-container/10 text-primary-container border border-primary-container/30 px-3 py-1 rounded-full font-label-sm text-label-sm">
<span class="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_5px_rgba(74,222,128,0.8)]"></span>
                                    Tersedia
                                </span>
</td>
<td class="py-4 px-6 text-right">
<div class="flex justify-end gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
<button class="p-2 rounded hover:bg-secondary-container/20 text-on-surface-variant hover:text-secondary-fixed transition-colors">
<span class="material-symbols-outlined text-lg">edit</span>
</button>
<button class="p-2 rounded hover:bg-error-container/20 text-on-surface-variant hover:text-error transition-colors">
<span class="material-symbols-outlined text-lg">delete</span>
</button>
</div>
</td>
</tr>
<!-- Row 3 -->
<tr class="hover:bg-surface-container-low transition-colors group bg-surface-container-lowest/30">
<td class="py-4 px-6">
<div class="w-12 h-12 rounded bg-surface-container-highest flex items-center justify-center border border-outline-variant">
<span class="material-symbols-outlined text-on-surface-variant opacity-50">roller_skating</span>
</div>
</td>
<td class="py-4 px-6 font-body-lg text-body-lg font-semibold text-on-surface-variant">Sewa Sepatu</td>
<td class="py-4 px-6">
<span class="bg-surface-variant text-on-surface font-label-sm text-label-sm px-3 py-1 rounded-full opacity-70">Rental</span>
</td>
<td class="py-4 px-6 font-body-md text-body-md text-on-surface-variant font-medium">Rp 25.000</td>
<td class="py-4 px-6">
<span class="inline-flex items-center gap-1.5 bg-error-container/10 text-error border border-error-container/30 px-3 py-1 rounded-full font-label-sm text-label-sm">
<span class="w-2 h-2 rounded-full bg-error shadow-[0_0_5px_rgba(255,180,171,0.5)]"></span>
                                    Habis
                                </span>
</td>
<td class="py-4 px-6 text-right">
<div class="flex justify-end gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
<button class="p-2 rounded hover:bg-secondary-container/20 text-on-surface-variant hover:text-secondary-fixed transition-colors">
<span class="material-symbols-outlined text-lg">edit</span>
</button>
<button class="p-2 rounded hover:bg-error-container/20 text-on-surface-variant hover:text-error transition-colors">
<span class="material-symbols-outlined text-lg">delete</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
<!-- Pagination Footer -->
<div class="bg-surface-container-high border-t border-outline-variant py-4 px-6 flex justify-between items-center">
<span class="font-label-sm text-label-sm text-on-surface-variant">Menampilkan 1-3 dari 3 item</span>
<div class="flex gap-1">
<button class="w-8 h-8 flex items-center justify-center rounded border border-outline-variant text-on-surface-variant hover:bg-surface-variant transition-colors disabled:opacity-50" disabled="">
<span class="material-symbols-outlined text-sm">chevron_left</span>
</button>
<button class="w-8 h-8 flex items-center justify-center rounded bg-primary-container text-on-primary-container font-label-md text-label-md font-bold">1</button>
<button class="w-8 h-8 flex items-center justify-center rounded border border-outline-variant text-on-surface-variant hover:bg-surface-variant transition-colors disabled:opacity-50" disabled="">
<span class="material-symbols-outlined text-sm">chevron_right</span>
</button>
</div>
</div>
</div>
</main>
</div>
</body></html>

<!DOCTYPE html >

    <html class="dark" lang="id"><head>
        <meta charset="utf-8" />
        <meta content="width=device-width, initial-scale=1.0" name="viewport" />
        <title>ProFutsal Admin - Laporan Keuangan</title>
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Montserrat:wght@700;800&amp;display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
        <script id="tailwind-config">
            tailwind.config = {
                darkMode: "class",
            theme: {
                extend: {
                "colors": {
                "surface-container": "#1a211b",
            "on-primary-fixed-variant": "#005227",
            "surface": "#0e150f",
            "outline-variant": "#3d4a3e",
            "on-secondary-fixed": "#001a42",
            "on-primary-container": "#005e2d",
            "on-error": "#690005",
            "surface-variant": "#2f372f",
            "error-container": "#93000a",
            "error": "#ffb4ab",
            "tertiary-fixed-dim": "#ffb784",
            "primary-fixed-dim": "#4de082",
            "on-secondary": "#002e6a",
            "secondary-container": "#0566d9",
            "secondary-fixed": "#d8e2ff",
            "inverse-on-surface": "#2b322b",
            "surface-container-high": "#242c25",
            "surface-bright": "#333b34",
            "outline": "#869486",
            "on-surface": "#dde5da",
            "secondary": "#adc6ff",
            "primary-fixed": "#6dfe9c",
            "inverse-surface": "#dde5da",
            "on-primary": "#003919",
            "background": "#0e150f",
            "primary": "#6bfb9a",
            "on-surface-variant": "#bccabb",
            "tertiary": "#ffd9c1",
            "on-tertiary-fixed-variant": "#6c3a0f",
            "inverse-primary": "#006d36",
            "surface-container-lowest": "#09100a",
            "on-primary-fixed": "#00210c",
            "secondary-fixed-dim": "#adc6ff",
            "on-tertiary-container": "#794418",
            "on-tertiary-fixed": "#301400",
            "surface-container-highest": "#2f372f",
            "on-error-container": "#ffdad6",
            "tertiary-fixed": "#ffdcc6",
            "surface-tint": "#4de082",
            "on-tertiary": "#4f2500",
            "surface-container-low": "#161d17",
            "primary-container": "#4ade80",
            "on-secondary-fixed-variant": "#004395",
            "surface-dim": "#0e150f",
            "tertiary-container": "#ffb47f",
            "on-secondary-container": "#e6ecff",
            "on-background": "#dde5da",
            // Required specific background logic for strict adherence to prompt
            "slate-900": "#0f172a",
            "slate-800": "#1e293b",
            "neon-green": "#6bfb9a"
                    },
            "borderRadius": {
                "DEFAULT": "0.25rem",
            "lg": "0.5rem",
            "xl": "0.75rem",
            "full": "9999px"
                    },
            "spacing": {
                "stack-gap-lg": "24px",
            "stack-gap-sm": "8px",
            "stack-gap-md": "16px",
            "unit": "4px",
            "container-margin": "20px",
            "gutter": "12px"
                    },
            "fontFamily": {
                "headline-md": ["Montserrat"],
            "headline-lg-mobile": ["Montserrat"],
            "body-lg": ["Inter"],
            "display-lg": ["Montserrat"],
            "headline-lg": ["Montserrat"],
            "label-sm": ["Inter"],
            "label-md": ["Inter"],
            "body-md": ["Inter"]
                    },
            "fontSize": {
                "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700" }],
            "headline-lg-mobile": ["24px", {"lineHeight": "32px", "fontWeight": "700" }],
            "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400" }],
            "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
            "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
            "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "500" }],
            "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
            "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
        </script>
        <style>
            body {background - color: #0F172A; } /* Strict requirement */
            .glass-panel {
                background - color: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
            .neon-glow {
                box - shadow: 0 0 15px rgba(107, 251, 154, 0.3);
        }
        </style>
    </head>
        <body class="text-on-surface antialiased font-body-md min-h-screen flex">
            <!-- SideNavBar (Shared Component JSON logic) -->
            <nav class="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container-low dark:bg-surface-container-low border-r border-outline-variant py-stack-gap-lg px-stack-gap-md z-50">
                <div class="flex items-center gap-3 mb-8 px-4">
                    <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-on-primary">
                        P
                    </div>
                    <div>
                        <h1 class="font-headline-md text-headline-md font-bold text-primary tracking-tight">ProFutsal</h1>
                        <p class="font-label-sm text-label-sm text-on-surface-variant">Elite Management</p>
                    </div>
                </div>
                <div class="flex flex-col gap-2 flex-grow">
                    <!-- Inactive -->
                    <a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">
                        <span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
                        Dashboard
                    </a>
                    <a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">
                        <span class="material-symbols-outlined" data-icon="calendar_month">calendar_month</span>
                        Calendar
                    </a>
                    <a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">
                        <span class="material-symbols-outlined" data-icon="point_of_sale">point_of_sale</span>
                        POS
                    </a>
                    <a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">
                        <span class="material-symbols-outlined" data-icon="verified_user">verified_user</span>
                        DP Verification
                    </a>
                    <a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">
                        <span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
                        F&amp;B Inventory
                    </a>
                    <!-- ACTIVE TAB (Intent mapped to Laporan/Reports) -->
                    <a class="flex items-center gap-3 px-4 py-3 rounded-lg text-primary font-bold border-r-4 border-primary bg-primary-container/10 transition-colors font-label-md text-label-md duration-150 transform hover:scale-[0.98]" href="#">
                        <span class="material-symbols-outlined" data-icon="assessment" data-weight="fill">assessment</span>
                        Reports
                    </a>
                    <a class="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">
                        <span class="material-symbols-outlined" data-icon="settings">settings</span>
                        Settings
                    </a>
                </div>
            </nav>
            <!-- Main Content Area -->
            <main class="flex-grow ml-0 md:ml-64 relative min-h-screen">
                <!-- TopNavBar (Shared Component) -->
                <header class="fixed top-0 right-0 w-full md:w-[calc(100%-16rem)] z-40 bg-surface/70 backdrop-blur-xl border-b border-outline-variant shadow-sm flex justify-between items-center px-container-margin h-16">
                    <h2 class="font-headline-md text-headline-md text-on-surface font-bold">Laporan Keuangan</h2>
                    <div class="flex items-center gap-4">
                        <div class="hidden lg:flex items-center bg-surface-container rounded-lg px-3 py-2 border border-outline-variant">
                            <span class="material-symbols-outlined text-on-surface-variant mr-2 text-sm" data-icon="calendar_today">calendar_today</span>
                            <span class="font-label-md text-label-md text-on-surface">01 Oct 2023 - 31 Oct 2023</span>
                        </div>
                        <button class="bg-primary text-black font-label-md text-label-md font-bold px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary/90 transition-all active:opacity-80 neon-glow">
                            <span class="material-symbols-outlined" data-icon="download">download</span>
                            Export
                        </button>
                        <div class="h-6 w-px bg-outline-variant mx-2"></div>
                        <button class="text-on-surface-variant hover:text-primary transition-all">
                            <span class="material-symbols-outlined" data-icon="notifications">notifications</span>
                        </button>
                        <div class="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant">
                            <img alt="Admin Profile" class="w-full h-full object-cover" data-alt="A professional headshot of a sports facility manager, smiling confidently. Studio lighting, dark sleek background, high-end corporate style, perfectly exposed." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3mcky-WSlehU_pzXAAXMtLkwkHtDdrv6uMitgK1W4w2wy-jG0qI161E3ywyYZNnXmiQaB82waLX_8KANiDOXbcPNWFhuAyJ-fIUqU9TAbHgjuyvnZHmPagZ82Bf8EqVtDZs4oD9Uo7zM774C4OEWlfkhVPXsx7MJiZ7k9amSHFghQ0YoDRd6x9_qO5Zw77108w1b8nNXThZcGT-l2RmxtMC4O_NhkmEQWFyLPODZANPexniDL025KpmkbCRrSRdqJK6-GscIenC8" />
                        </div>
                    </div>
                </header>
                <!-- Content Canvas -->
                <div class="pt-24 px-container-margin pb-stack-gap-lg w-full max-w-7xl mx-auto">
                    <!-- High Density Data Grid -->
                    <div class="glass-panel rounded-xl overflow-hidden flex flex-col shadow-lg">
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead>
                                    <tr class="bg-surface-container-high/50 border-b border-outline-variant">
                                        <th class="p-4 font-label-md text-label-md text-on-surface-variant whitespace-nowrap">Tanggal</th>
                                        <th class="p-4 font-label-md text-label-md text-on-surface-variant whitespace-nowrap">ID Transaksi</th>
                                        <th class="p-4 font-label-md text-label-md text-on-surface-variant whitespace-nowrap">Tipe</th>
                                        <th class="p-4 font-label-md text-label-md text-on-surface-variant text-right whitespace-nowrap">Pemasukan Lapangan</th>
                                        <th class="p-4 font-label-md text-label-md text-on-surface-variant text-right whitespace-nowrap">Pemasukan F&amp;B</th>
                                        <th class="p-4 font-label-md text-label-md text-on-surface-variant text-right whitespace-nowrap">Total</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-outline-variant/30 font-body-md text-on-surface">
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">01 Oct 2023, 18:00</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9982A</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-secondary-container/20 text-secondary border border-secondary/30 text-xs font-semibold">Online</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 350.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 45.000</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 395.000</td>
                                    </tr>
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">01 Oct 2023, 19:30</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9982B</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-surface-container-high text-on-surface border border-outline-variant text-xs font-semibold">Walk-in</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 300.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 120.000</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 420.000</td>
                                    </tr>
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">02 Oct 2023, 16:00</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9983C</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-secondary-container/20 text-secondary border border-secondary/30 text-xs font-semibold">Online</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 350.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 0</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 350.000</td>
                                    </tr>
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">02 Oct 2023, 20:00</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9984D</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-surface-container-high text-on-surface border border-outline-variant text-xs font-semibold">Walk-in</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 400.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 85.000</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 485.000</td>
                                    </tr>
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">03 Oct 2023, 17:00</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9985E</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-secondary-container/20 text-secondary border border-secondary/30 text-xs font-semibold">Online</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 350.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 25.000</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 375.000</td>
                                    </tr>
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">03 Oct 2023, 21:00</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9986F</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-secondary-container/20 text-secondary border border-secondary/30 text-xs font-semibold">Online</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 400.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 150.000</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 550.000</td>
                                    </tr>
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">04 Oct 2023, 15:00</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9987G</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-surface-container-high text-on-surface border border-outline-variant text-xs font-semibold">Walk-in</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 250.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 10.000</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 260.000</td>
                                    </tr>
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">04 Oct 2023, 19:00</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9988H</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-secondary-container/20 text-secondary border border-secondary/30 text-xs font-semibold">Online</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 400.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 65.000</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 465.000</td>
                                    </tr>
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">05 Oct 2023, 18:30</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9989I</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-surface-container-high text-on-surface border border-outline-variant text-xs font-semibold">Walk-in</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 350.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 90.000</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 440.000</td>
                                    </tr>
                                    <tr class="hover:bg-surface-variant/30 transition-colors">
                                        <td class="p-4 whitespace-nowrap text-sm">05 Oct 2023, 20:00</td>
                                        <td class="p-4 whitespace-nowrap font-mono text-xs text-on-surface-variant">TRX-9990J</td>
                                        <td class="p-4 whitespace-nowrap"><span class="px-2 py-1 rounded bg-secondary-container/20 text-secondary border border-secondary/30 text-xs font-semibold">Online</span></td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 400.000</td>
                                        <td class="p-4 whitespace-nowrap text-right text-sm">Rp 0</td>
                                        <td class="p-4 whitespace-nowrap text-right font-semibold text-sm">Rp 400.000</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <!-- Summary Footer -->
                        <div class="bg-surface-container-high border-t border-outline-variant p-6 flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
                            <div class="flex flex-col">
                                <span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Total Pendapatan (Periode Ini)</span>
                                <span class="text-xs text-on-surface-variant mt-1">Menampilkan 10 dari 245 transaksi</span>
                            </div>
                            <div class="text-right">
                                <span class="font-headline-lg text-headline-lg text-primary font-bold tracking-tight text-shadow-glow">Rp 45.500.000</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </body></html>