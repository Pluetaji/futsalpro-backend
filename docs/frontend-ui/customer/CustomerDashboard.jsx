< !DOCTYPE html > <html class="dark" lang="id"><head>
    <meta charset="utf-8">
        <meta content="width=device-width, initial-scale=1.0" name="viewport">
            <title>Dashboard Customer - FUTSALPRO</title>
            <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
            <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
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
                                "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400" }],
                            "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "500" }],
                            "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                            "headline-lg-mobile": ["24px", {"lineHeight": "32px", "fontWeight": "700" }],
                            "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400" }],
                            "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                            "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "700" }],
                            "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "800" }]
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
                            .neon-glow {
                                box - shadow: 0 0 15px rgba(107, 251, 154, 0.3);
        }
                            /* Custom scrollbar for horizontal lists */
                            .no-scrollbar::-webkit-scrollbar {
                                display: none;
        }
                            .no-scrollbar {
                                -ms - overflow - style: none;
                            scrollbar-width: none;
        }
                        </style>
                    </head>
                    <body class="bg-background text-on-background min-h-screen flex flex-col font-body-md antialiased pt-16 pb-24 md:pb-0">
                        <!-- TopAppBar -->
                        <header class="bg-surface/80 backdrop-blur-md fixed top-0 w-full flex justify-between items-center px-container-margin h-16 z-50 transition-opacity">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-primary dark:text-primary font-display-lg text-headline-md tracking-tighter" data-icon="sports_soccer">sports_soccer</span>
                                <span class="font-headline-md text-headline-md-mobile text-primary dark:text-primary tracking-tighter font-extrabold uppercase">FUTSALPRO</span>
                            </div>
                            <div class="flex items-center gap-4">
                                <img alt="User Avatar" class="w-10 h-10 rounded-full object-cover border-2 border-primary" data-alt="A close-up portrait of a young athletic male with short dark hair, wearing a sleek black sports jersey with subtle neon green accents. He has a focused, determined expression. The background is a deeply blurred, dark futsal arena with atmospheric stadium lighting. The style is modern, cinematic, and high-contrast, fitting a premium sports app aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuARbzyAZ8rn96MNUV38JgSsWCuzkU3Qkj4rxN8mdNgpQByK0psJS4KCdN4OvQms8-waPAZ7z6Vom3AsUXSkP9jcwy2cznAzGPJRU3nv2wMYtkblqMERk9DU5rE8fKVZmFSqAuS-yfhNedqYjzBYA2eaCGsMwlUBBJXReB7D--Yzv4uX3w2cXgMlWH3ZJCQ7JPwD1AVz0fbbWzo63W1OWfBptbkqZ9RBWREx549EwhKpSMTf_7VXnfYMSUDbjl8V_tfs3UgIN5YaRYo">
                            </div>
                        </header>
                        <main class="flex-grow flex flex-col w-full max-w-3xl mx-auto md:mt-8 px-container-margin gap-stack-gap-lg">
                            <!-- Welcome Section -->
                            <section class="mt-stack-gap-md">
                                <h1 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Halo, Dheka!</h1>
                                <p class="font-body-md text-body-md text-on-surface-variant mt-1">Siap untuk pertandingan hari ini?</p>
                            </section>
                            <!-- Segmented Tabs -->
                            <section class="w-full bg-surface-container rounded-lg p-1 flex">
                                <button class="flex-1 py-2 text-center rounded-md bg-primary text-on-primary font-label-md text-label-md transition-all neon-glow">
                                    Jadwal Aktif
                                </button>
                                <button class="flex-1 py-2 text-center rounded-md text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-all">
                                    Riwayat
                                </button>
                            </section>
                            <!-- Active Schedule Card -->
                            <section class="flex flex-col gap-stack-gap-md">
                                <div class="glass-panel rounded-xl p-5 flex flex-col gap-4 relative overflow-hidden">
                                    <!-- Decorative Element -->
                                    <div class="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none"></div>
                                    <!-- Header: Date & Status -->
                                    <div class="flex justify-between items-start">
                                        <div class="flex flex-col">
                                            <span class="font-label-sm text-label-sm text-primary uppercase tracking-wider">MENDATANG</span>
                                            <h2 class="font-headline-md text-headline-md-mobile md:text-headline-md text-on-surface mt-1">Selasa, 13 Okt</h2>
                                            <div class="flex items-center gap-2 mt-2 text-on-surface-variant">
                                                <span class="material-symbols-outlined text-[18px]">schedule</span>
                                                <span class="font-body-md text-body-md">18:00 - 20:00</span>
                                            </div>
                                        </div>
                                        <div class="bg-primary/20 text-primary px-3 py-1 rounded-full font-label-sm text-label-sm border border-primary/30 flex items-center gap-1">
                                            <span class="material-symbols-outlined text-[14px]">check_circle</span>
                                            Lunas
                                        </div>
                                    </div>
                                    <hr class="border-outline-variant/30">
                                        <!-- Venue Details -->
                                        <div class="flex gap-4 items-center">
                                            <div class="w-16 h-16 rounded-lg bg-surface-container-high flex items-center justify-center border border-outline-variant/50">
                                                <span class="material-symbols-outlined text-primary text-3xl">stadium</span>
                                            </div>
                                            <div class="flex flex-col">
                                                <h3 class="font-label-md text-label-md text-on-surface">Lapangan A - Indoor</h3>
                                                <p class="font-body-md text-body-md text-on-surface-variant text-sm mt-1">Futsal Arena Sudirman</p>
                                            </div>
                                        </div>
                                        <!-- Actions -->
                                        <div class="flex justify-between items-center mt-2 pt-4 border-t border-outline-variant/20">
                                            <button class="text-error font-label-md text-label-md hover:underline bg-transparent px-2 py-1 transition-colors">
                                                Batalkan Pesanan
                                            </button>
                                            <button class="bg-surface-container-highest text-primary hover:bg-surface-variant px-4 py-2 rounded-lg font-label-md text-label-md flex items-center gap-2 transition-colors border border-primary/20">
                                                <span class="material-symbols-outlined text-[18px]">qr_code_scanner</span>
                                                Tampilkan QR
                                            </button>
                                        </div>
                                </div>
                                <!-- Empty State / Suggestion (if no more active) -->
                                <div class="mt-4 p-6 border border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center text-center opacity-70">
                                    <span class="material-symbols-outlined text-4xl text-on-surface-variant mb-2">event_available</span>
                                    <p class="font-body-md text-body-md text-on-surface">Belum ada jadwal lain.</p>
                                    <button class="mt-4 text-primary font-label-md text-label-md hover:underline flex items-center gap-1">
                                        Cari Lapangan <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
                                    </button>
                                </div>
                            </section>
                        </main>
                        <!-- BottomNavBar (Mobile Only) -->
                        <nav class="md:hidden bg-surface-container/70 dark:bg-surface-container/70 fixed bottom-0 left-0 w-full z-50 flex justify-between items-center px-container-margin py-4 rounded-t-xl backdrop-blur-xl border-t border-white/5 shadow-lg shadow-primary/20">
                            <!-- Assuming Dashboard is 'Summary' or similar primary intent -->
                            <button class="flex flex-row items-center justify-center bg-primary text-on-primary rounded-full px-6 py-3 font-bold font-label-md text-label-md hover:brightness-110 active:scale-[0.98] transition-transform">
                                <span class="material-symbols-outlined mr-2" data-icon="shopping_cart">shopping_cart</span>
                                Summary
                            </button>
                            <button class="flex flex-col items-start justify-center text-on-surface px-2 font-label-md text-label-md hover:brightness-110 transition-transform">
                                <span class="material-symbols-outlined mb-1" data-icon="arrow_forward">arrow_forward</span>
                                Lanjut Pembayaran
                            </button>
                        </nav>
                    </body></html>

                <!DOCTYPE html><html class="dark" lang="id"><head>
                    <meta charset="utf-8">
                        <meta content="width=device-width, initial-scale=1.0" name="viewport">
                            <title>Cancellation Confirmation</title>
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
                                            body {background - color: #0F172A; } /* Level 0 Base */
                                            .glass-panel {
                                                background - color: rgba(30, 41, 59, 0.7); /* Level 2 Overlay */
                                            backdrop-filter: blur(20px);
                                            border: 1px solid rgba(255, 255, 255, 0.05);
        }
                                        </style>
                                    </head>
                                    <body class="font-body-md text-body-md text-on-background min-h-screen flex items-center justify-center relative overflow-hidden">
                                        <!-- Mock Background Content to show overlay effect -->
                                        <div class="absolute inset-0 z-0 opacity-30 pointer-events-none" data-alt="A vibrant, high-contrast night-time indoor futsal pitch. The scene features glowing neon green accents against deep navy blue turf. Bright overhead LED floodlights illuminate the synthetic grass. The aesthetic is modern, elite sports facility with sharp, angular architectural elements and a highly technical, futuristic atmosphere." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBz3Lpl2QcA975vcNLRIaLKZJ4_2vVE3XgMrCQLZLjPz5gi9BCqKJXhHKAKlUYrw-r15gBmYdiOSD8lW-xkcDcoiRYOVBmfOoiOILrNd487TcOhe7G40lgDEnacY7c_eNpCWHxg10c5pGfvSiZ3c4mdXLWOhidXb2oqwdYtjiuCHUlIEFoLRhon3d3CXJRudeiIViF4kRYBnmbsiY5TMOwtAMBGoG43rOUInOtIhZB4y4ZDDx-JJf9SOR2ruXETnyyRN2JV9mNdLlw'); background-size: cover; background-position: center;">
                                            <div class="w-full h-full bg-surface/50 backdrop-blur-sm"></div>
                                        </div>
                                        <!-- Main Overlay Container -->
                                        <div class="fixed inset-0 z-50 flex items-center justify-center p-container-margin bg-background/80 backdrop-blur-md">
                                            <!-- Cancellation Modal -->
                                            <div class="glass-panel w-full max-w-md rounded-xl p-stack-gap-lg flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
                                                <!-- Warning Icon -->
                                                <div class="w-16 h-16 rounded-full bg-error-container/20 flex items-center justify-center mb-stack-gap-md border border-error/20">
                                                    <span class="material-symbols-outlined text-error text-4xl" style="font-variation-settings: 'FILL' 1;">warning</span>
                                                </div>
                                                <!-- Typography Content -->
                                                <h2 class="font-headline-md text-headline-md text-on-surface mb-stack-gap-sm">Batalkan Jadwal?</h2>
                                                <p class="font-body-md text-body-md text-on-surface-variant mb-stack-gap-lg">
                                                    Apakah Anda yakin ingin membatalkan jadwal ini? DP yang sudah dibayarkan tidak dapat dikembalikan.
                                                </p>
                                                <!-- Action Buttons -->
                                                <div class="flex flex-col sm:flex-row w-full gap-stack-gap-md">
                                                    <button class="flex-1 py-3 px-6 rounded-lg font-label-md text-label-md text-on-surface border border-outline-variant hover:bg-surface-container-highest transition-colors duration-200" type="button">
                                                        Kembali
                                                    </button>
                                                    <button class="flex-1 py-3 px-6 rounded-lg font-label-md text-label-md bg-error text-on-error hover:brightness-110 transition-all duration-200 shadow-[0_0_15px_rgba(255,180,171,0.3)]" type="button">
                                                        Ya, Batalkan
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </body></html>