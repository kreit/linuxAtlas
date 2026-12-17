      (function () {
        const $ = (s) => document.querySelector(s),
          $$ = (s) => [...document.querySelectorAll(s)];
        const esc = (s) =>
          String(s).replace(
            /[&<>"]/g,
            (c) =>
              ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
          );
        function toast(m) {
          const t = $("#toast");
          t.textContent = m;
          t.classList.add("show");
          clearTimeout(t._t);
          t._t = setTimeout(() => t.classList.remove("show"), 1400);
        }

        const DISTROS = [
          {
            id: "ubuntu",
            name: "Ubuntu",
            family: "Debian/Ubuntu",
            base: "Debian",
            model: "Fixed",
            ver: "26.04 LTS / 26.10",
            pkg: "APT (.deb) + Snap",
            init: "systemd",
            des: ["GNOME (default)", "KDE (Kubuntu)", "Xfce (Xubuntu)"],
            skill: "Beginner",
            ram: "4 GB",
            goals: ["daily", "dev", "server", "gaming"],
            summary:
              "The most widely supported desktop & cloud Linux distribution, backed by Canonical with 5-year LTS cycles (10 years with free Ubuntu Pro).",
            pros: [
              "Massive hardware & third-party .deb vendor support",
              "5-year LTS security updates (26.04 LTS to 2031)",
              "Huge community, tutorials, and cloud/WSL defaults",
            ],
            cons: [
              "Pushes Snap packages (slower cold-start, forced updates)",
              "Older package versions between 2-year LTS releases",
              "GNOME is heavily customized from upstream",
            ],
            software:
              "Steam/Proton, official NVIDIA driver PPA/installer, Docker, VS Code, DaVinci Resolve, LibreOffice, full Snap & Flatpak (manual).",
            scores: {
              stability: 9,
              freshness: 5,
              gaming: 7,
              beginner: 10,
              custom: 6,
            },
          },

          {
            id: "mint",
            name: "Linux Mint",
            family: "Debian/Ubuntu",
            base: "Ubuntu LTS (or Debian for LMDE 7)",
            model: "Fixed",
            ver: '22.3 "Zena" / LMDE 7',
            pkg: "APT (.deb) + Flatpak",
            init: "systemd",
            des: ["Cinnamon", "MATE", "Xfce"],
            skill: "Beginner",
            ram: "2 GB",
            goals: ["daily", "old", "gaming"],
            summary:
              "Built for comfort and Windows switchers: familiar Cinnamon desktop, curated Update Manager, Timeshift snapshots, and Snap disabled by default.",
            pros: [
              "Zero-friction Windows-like workflow out of the box",
              "Snap Store blocked by default; Flatpak integrated cleanly",
              "Rock-solid Ubuntu LTS / Debian base with Driver Manager",
            ],
            cons: [
              "Cinnamon Wayland session still maturing vs GNOME/KDE",
              "Conservative kernel/Mesa versions unless HWE enabled",
              "Not aimed at enterprise servers",
            ],
            software:
              "Steam, Lutris, NVIDIA Driver Manager, LibreOffice, GIMP, Flatpak/Flathub pre-enabled.",
            scores: {
              stability: 10,
              freshness: 4,
              gaming: 7,
              beginner: 10,
              custom: 6,
            },
          },

          {
            id: "debian",
            name: "Debian",
            family: "Debian/Ubuntu",
            base: "Independent Root",
            model: "Fixed",
            ver: '13 "Trixie" (2025–2030)',
            pkg: "APT (.deb)",
            init: "systemd",
            des: ["GNOME", "KDE", "Xfce", "LXQt", "Headless"],
            skill: "Intermediate",
            ram: "1 GB (server) / 2 GB",
            goals: ["server", "daily", "dev"],
            summary:
              "The universal operating system and ancestor of Ubuntu, Mint, and Kali. Famous for strict free-software governance and unmatched stability.",
            pros: [
              "Legendary stability for servers and set-and-forget workstations",
              "59,000+ packages across multiple CPU architectures",
              "Zero corporate lock-in; completely community-governed",
            ],
            cons: [
              "Stable branch ships older software (use Flatpak/Backports for newer)",
              "Non-free firmware/NVIDIA setup requires slightly more care",
              "Installer looks dated compared to Ubuntu/Fedora",
            ],
            software:
              "APT massive repository, Docker/Podman, Apache/Nginx, PostgreSQL, Flatpak, Steam (via multilib).",
            scores: {
              stability: 10,
              freshness: 3,
              gaming: 5,
              beginner: 6,
              custom: 8,
            },
          },

          {
            id: "popos",
            name: "Pop!_OS",
            family: "Debian/Ubuntu",
            base: "Ubuntu LTS",
            model: "Fixed",
            ver: "26.04 LTS (COSMIC 1.12)",
            pkg: "APT (.deb) + Flatpak",
            init: "systemd",
            des: ["COSMIC (Rust-based)"],
            skill: "Beginner",
            ram: "4 GB",
            goals: ["daily", "dev", "gaming"],
            summary:
              "System76's creator, STEM, and gaming powerhouse featuring the Rust-written COSMIC desktop with native auto-tiling and hybrid GPU switching.",
            pros: [
              "Best-in-class out-of-the-box NVIDIA ISO & hybrid graphics",
              "Fast Rust-based COSMIC desktop with optional auto-tiling",
              "Built-in recovery partition & full-disk encryption by default",
            ],
            cons: [
              "COSMIC is newer than GNOME/KDE (occasional minor rough edges)",
              "Smaller third-party extension ecosystem than GNOME",
            ],
            software:
              "Dedicated NVIDIA/AMD ISOs, Steam, TensorFlow/PyTorch CUDA readiness, Flatpak + APT, Blender.",
            scores: {
              stability: 8,
              freshness: 6,
              gaming: 9,
              beginner: 9,
              custom: 7,
            },
          },

          {
            id: "elementary",
            name: "elementary OS",
            family: "Debian/Ubuntu",
            base: "Ubuntu LTS",
            model: "Fixed",
            ver: "8.x",
            pkg: "APT + Flatpak (AppCenter)",
            init: "systemd",
            des: ["Pantheon"],
            skill: "Beginner",
            ram: "4 GB",
            goals: ["daily"],
            summary:
              "A macOS-inspired, design-first desktop focused on visual consistency, curated Flatpak apps, and distraction-free ergonomics.",
            pros: [
              "Cohesive, polished Pantheon desktop & native GTK apps",
              "Pay-what-you-want curated AppCenter",
              "Great for macOS switchers seeking simplicity",
            ],
            cons: [
              "Opinionated UI resists heavy customization",
              "Fewer built-in power-user/gaming tweaks",
            ],
            software:
              "Curated Flatpak AppCenter, Flathub sideloading, LibreOffice, web browsers, basic Steam via Flatpak.",
            scores: {
              stability: 8,
              freshness: 4,
              gaming: 5,
              beginner: 9,
              custom: 3,
            },
          },

          {
            id: "zorin",
            name: "Zorin OS",
            family: "Debian/Ubuntu",
            base: "Ubuntu LTS",
            model: "Fixed",
            ver: "17.x / 18",
            pkg: "APT + Flatpak + Snap",
            init: "systemd",
            des: ["Custom GNOME / Xfce (Lite)"],
            skill: "Beginner",
            ram: "2 GB",
            goals: ["daily", "old"],
            summary:
              "Polished desktop tailored for Windows and macOS refugees, featuring Zorin Appearance layout switching and Wine/Windows-app guidance.",
            pros: [
              "Familiar Windows/macOS layouts at a click",
              "Supports APT, Flatpak, Snap, and AppImage out of the box",
              "Lightweight Lite edition revives older laptops",
            ],
            cons: [
              "Pro edition is paid (Core is free and complete)",
              "Older Ubuntu LTS base lags behind bleeding-edge gaming",
            ],
            software:
              "Wine/Bottles integration, Steam, OnlyOffice/LibreOffice, NVIDIA ISO option.",
            scores: {
              stability: 9,
              freshness: 4,
              gaming: 6,
              beginner: 10,
              custom: 5,
            },
          },

          {
            id: "mxlinux",
            name: "MX Linux",
            family: "Debian/Ubuntu",
            base: "Debian Stable + antiX",
            model: "Fixed",
            ver: "MX-23 / 25",
            pkg: "APT (.deb) + Flatpak",
            init: "SysVinit (systemd optional)",
            des: ["Xfce", "KDE", "Fluxbox"],
            skill: "Beginner",
            ram: "1 GB",
            goals: ["old", "daily"],
            summary:
              "A fast, midweight Debian-based desktop famed for its MX Tools suite, live USB persistence, and rock-solid performance on older PCs.",
            pros: [
              "Runs fast on 10-year-old laptops while staying full-featured",
              "MX Tools make snapshots, boot repair, and codecs effortless",
              "Choice of SysVinit or systemd",
            ],
            cons: [
              "Default Xfce aesthetic feels utilitarian",
              "Not designed for bleeding-edge Wayland gaming",
            ],
            software:
              "APT, Flatpak, MX Package Installer (curated popular apps), LibreOffice, GIMP.",
            scores: {
              stability: 10,
              freshness: 4,
              gaming: 5,
              beginner: 8,
              custom: 7,
            },
          },

          {
            id: "kali",
            name: "Kali Linux",
            family: "Security/Specialized",
            base: "Debian Testing",
            model: "Rolling",
            ver: "2026.x",
            pkg: "APT (.deb)",
            init: "systemd",
            des: ["Xfce", "GNOME", "KDE"],
            skill: "Advanced",
            ram: "2 GB",
            goals: ["privacy", "dev"],
            summary:
              "Offensive Security's penetration testing and digital forensics platform preloaded with 600+ security auditing tools.",
            pros: [
              "Industry-standard toolkit: Nmap, Metasploit, Wireshark, Burp",
              "Runs live from USB, VM, WSL, or ARM",
              "Rolling Debian Testing keeps security tools current",
            ],
            cons: [
              "NOT meant as a daily driver desktop OS",
              "Steep learning curve; misusing tools can break systems",
            ],
            software:
              "600+ pentesting tools, Docker, Python security libs, SDR & wireless auditing.",
            scores: {
              stability: 6,
              freshness: 8,
              gaming: 2,
              beginner: 3,
              custom: 7,
            },
          },

          {
            id: "tails",
            name: "Tails",
            family: "Security/Specialized",
            base: "Debian Stable",
            model: "Fixed",
            ver: "6.x",
            pkg: "APT (Amnesic)",
            init: "systemd",
            des: ["GNOME"],
            skill: "Intermediate",
            ram: "2 GB",
            goals: ["privacy"],
            summary:
              "The Amnesic Incognito Live System: boots from USB, routes all traffic through Tor, and wipes RAM on shutdown leaving zero trace.",
            pros: [
              "Built-in Tor routing + MAC spoofing + OnionShare",
              "Leaves zero forensic footprint on the host computer",
              "Optional encrypted Persistent Storage",
            ],
            cons: [
              "Slow browsing due to Tor network latency",
              "Not meant for gaming, heavy dev, or persistent desktop use",
            ],
            software:
              "Tor Browser, KeePassXC, Thunderbird (OpenPGP), Kleopatra, GIMP, Audacity.",
            scores: {
              stability: 9,
              freshness: 5,
              gaming: 1,
              beginner: 7,
              custom: 2,
            },
          },

          {
            id: "fedora",
            name: "Fedora Workstation",
            family: "Fedora/RHEL",
            base: "Independent (Red Hat upstream)",
            model: "Fixed",
            ver: "45 (Nov 2026)",
            pkg: "DNF5 (.rpm) + Flatpak",
            init: "systemd",
            des: ["GNOME (Workstation)", "KDE Plasma"],
            skill: "Intermediate",
            ram: "4 GB",
            goals: ["daily", "dev", "gaming"],
            summary:
              "Red Hat's community-driven showcase for modern Linux: Wayland, PipeWire, SELinux, Btrfs, and fresh kernels every 6 months.",
            pros: [
              "Ideal balance of stability and fresh kernels/software",
              "Pure upstream GNOME or KDE Plasma experience",
              "Strong security defaults (SELinux, zram, Btrfs)",
            ],
            cons: [
              "13-month lifecycle per release means upgrading twice a year",
              "Requires enabling RPM Fusion for proprietary codecs & NVIDIA",
            ],
            software:
              "DNF5, Flathub, Podman/Docker, Steam, Blender, VS Code, OBS Studio.",
            scores: {
              stability: 8,
              freshness: 9,
              gaming: 8,
              beginner: 8,
              custom: 7,
            },
          },

          {
            id: "atomic",
            name: "Fedora Atomic (Silverblue)",
            family: "Fedora/RHEL",
            base: "Fedora",
            model: "Immutable",
            ver: "45 Atomic",
            pkg: "rpm-ostree + Flatpak + Toolbox",
            init: "systemd",
            des: ["GNOME (Silverblue)", "KDE (Kinoite)", "COSMIC"],
            skill: "Intermediate",
            ram: "4 GB",
            goals: ["dev", "daily"],
            summary:
              "An immutable, image-based Fedora desktop where the core OS is read-only and apps live in Flatpaks or Distrobox/Toolbox containers.",
            pros: [
              "Virtually unbreakable updates with instant boot-menu rollbacks",
              "Clean separation between base OS and user apps",
              "Ideal for container-first developers",
            ],
            cons: [
              "Traditional dnf install workflows require rpm-ostree layering",
              "Slight mental shift for users used to mutating /usr",
            ],
            software:
              "Flatpak/Flathub, Toolbox/Distrobox (run Ubuntu/Arch CLI tools), Podman, VS Code.",
            scores: {
              stability: 10,
              freshness: 8,
              gaming: 7,
              beginner: 6,
              custom: 5,
            },
          },

          {
            id: "bazzite",
            name: "Bazzite",
            family: "Fedora/RHEL",
            base: "Fedora Atomic (Universal Blue)",
            model: "Immutable",
            ver: "45-based",
            pkg: "rpm-ostree + Flatpak + Brew",
            init: "systemd",
            des: ["KDE Plasma", "GNOME", "Steam Gaming Mode"],
            skill: "Beginner",
            ram: "4 GB",
            goals: ["gaming", "daily"],
            summary:
              "The premier gaming & handheld Linux OS: immutable Fedora base preloaded with Steam, Proton, NVIDIA drivers, HDR, VRR, and 90-day rollbacks.",
            pros: [
              "Zero-config gaming: Steam, Lutris, Gamescope, & NVIDIA built in",
              "Immutable image rollbacks prevent driver updates from bricking PC",
              "Dedicated HTPC & handheld (ROG Ally / Legion Go) editions",
            ],
            cons: [
              "Deep kernel/system tinkering is harder than on Arch",
              "Large image downloads during OS updates",
            ],
            software:
              "Steam, Proton-GE, Lutris, Heroic Games Launcher, OBS, Discord, Flatpak, Homebrew.",
            scores: {
              stability: 9,
              freshness: 8,
              gaming: 10,
              beginner: 9,
              custom: 5,
            },
          },

          {
            id: "nobara",
            name: "Nobara",
            family: "Fedora/RHEL",
            base: "Fedora",
            model: "Fixed",
            ver: "43–45",
            pkg: "DNF + Flatpak",
            init: "systemd",
            des: ["KDE Plasma (Official)", "GNOME"],
            skill: "Beginner",
            ram: "4 GB",
            goals: ["gaming"],
            summary:
              "Maintained by GloriousEggroll (Proton-GE creator), adding gaming kernel patches, OBS plugins, and one-click NVIDIA/codec setup to Fedora.",
            pros: [
              "Pre-configured for gaming, streaming, and content creation",
              "Includes OBS Studio, Wine/Proton tweaks, and DaVinci Resolve fixes",
              "Mutable Fedora base allows normal DNF customization",
            ],
            cons: [
              "Small hobby project maintained largely by one lead dev",
              "Not intended for critical production servers",
            ],
            software:
              "Steam, Proton-GE, OBS Studio, Lutris, Blender, DaVinci Resolve helpers.",
            scores: {
              stability: 7,
              freshness: 9,
              gaming: 10,
              beginner: 8,
              custom: 7,
            },
          },

          {
            id: "rocky",
            name: "Rocky / AlmaLinux",
            family: "Fedora/RHEL",
            base: "RHEL-compatible",
            model: "Fixed",
            ver: "9.x / 10.x",
            pkg: "DNF (.rpm)",
            init: "systemd",
            des: ["GNOME (optional)", "Headless Server"],
            skill: "Intermediate",
            ram: "2 GB",
            goals: ["server", "dev"],
            summary:
              "Free, binary-compatible Red Hat Enterprise Linux (RHEL) clones built for 10-year production server stability and enterprise workloads.",
            pros: [
              "10-year security support lifecycle per major version",
              "1:1 compatibility with RHEL enterprise software & certifications",
              "SELinux + Podman + enterprise-grade XFS defaults",
            ],
            cons: [
              "Very old desktop packages (needs EPEL/Flatpak for modern GUI apps)",
              "Overkill for casual home laptops or gaming",
            ],
            software:
              "Enterprise databases, Kubernetes/OpenShift, Podman, Nginx, Ansible, EPEL.",
            scores: {
              stability: 10,
              freshness: 2,
              gaming: 2,
              beginner: 5,
              custom: 5,
            },
          },

          {
            id: "arch",
            name: "Arch Linux",
            family: "Arch",
            base: "Independent Root",
            model: "Rolling",
            ver: "Rolling",
            pkg: "pacman + AUR",
            init: "systemd",
            des: ["DIY (choose any DE/WM)"],
            skill: "Advanced",
            ram: "1 GB",
            goals: ["dev", "custom", "daily", "gaming"],
            summary:
              "Minimalist, DIY rolling-release distro where you build your exact system from a command line, backed by the legendary Arch Wiki and AUR.",
            pros: [
              "Access to the AUR (virtually every Linux program ever packaged)",
              "Always latest kernels, Mesa, and toolchains",
              "The Arch Wiki is the best documentation in computing",
            ],
            cons: [
              "Manual CLI install (or archinstall script) & maintenance required",
              "Rolling updates occasionally require reading archlinux.org news",
              "No hand-holding if you misconfigure",
            ],
            software:
              "Official repos + AUR (yay/paru), Hyprland, KDE, GNOME, Steam, Docker, full dev stack.",
            scores: {
              stability: 7,
              freshness: 10,
              gaming: 9,
              beginner: 2,
              custom: 10,
            },
          },

          {
            id: "endeavour",
            name: "EndeavourOS",
            family: "Arch",
            base: "Arch Linux",
            model: "Rolling",
            ver: "Rolling",
            pkg: "pacman + yay (AUR)",
            init: "systemd",
            des: ["KDE", "GNOME", "Xfce", "i3", "Sway"],
            skill: "Intermediate",
            ram: "2 GB",
            goals: ["dev", "daily", "gaming"],
            summary:
              "Arch Linux with a friendly graphical Calamares installer, sane defaults, and `yay` pre-configured — without straying from pure Arch repos.",
            pros: [
              "True Arch experience without the manual partitioning/install",
              "Pre-installed yay AUR helper & helpful welcome tools",
              "Lighter and closer to upstream Arch than Manjaro",
            ],
            cons: [
              "Still a rolling release: you must update thoughtfully",
              "Terminal-centric philosophy expects you to learn pacman",
            ],
            software:
              "Full Arch + AUR ecosystem, Steam, PipeWire, NVIDIA installer script.",
            scores: {
              stability: 7,
              freshness: 10,
              gaming: 9,
              beginner: 5,
              custom: 9,
            },
          },

          {
            id: "cachyos",
            name: "CachyOS",
            family: "Arch",
            base: "Arch Linux",
            model: "Rolling",
            ver: "Rolling",
            pkg: "pacman + AUR",
            init: "systemd",
            des: ["KDE", "GNOME", "Hyprland", "Xfce"],
            skill: "Intermediate",
            ram: "2 GB",
            goals: ["gaming", "dev"],
            summary:
              "Performance-obsessed Arch derivative compiling packages for modern CPUs (x86-64-v3/v4, Zen 4) with LTO/PGO and custom BORE kernel schedulers.",
            pros: [
              "Snappy, CPU-optimized packages & tuned gaming/desktop kernels",
              "Easy graphical installer with Btrfs snapshots & NVIDIA auto-setup",
              "Full Arch + AUR compatibility",
            ],
            cons: [
              "Requires CPU from ~2015+ for v3/v4 optimized repos",
              "Rolling release pace demands occasional maintenance",
            ],
            software:
              "Steam, CachyOS gaming meta-package, Proton-CachyOS, AUR, Docker.",
            scores: {
              stability: 7,
              freshness: 10,
              gaming: 10,
              beginner: 6,
              custom: 9,
            },
          },

          {
            id: "manjaro",
            name: "Manjaro",
            family: "Arch",
            base: "Arch (curated)",
            model: "Rolling",
            ver: "Rolling (2-week delay)",
            pkg: "pacman + Pamac + Flatpak",
            init: "systemd",
            des: ["KDE", "GNOME", "Xfce"],
            skill: "Beginner",
            ram: "2 GB",
            goals: ["daily", "gaming"],
            summary:
              "Arch-based desktop that holds Arch packages back ~2 weeks for extra testing and ships a friendly graphical app store (Pamac).",
            pros: [
              "Very polished out-of-the-box KDE/Xfce/GNOME themes",
              "Graphical Pamac store & easy kernel/NVIDIA switcher",
              "Hardware detection (mhwd) works smoothly",
            ],
            cons: [
              "2-week repo delay can occasionally desync with AUR packages",
              "History of minor project management hiccups",
            ],
            software:
              "Pamac GUI (Repos + AUR + Flatpak + Snap), Steam, LibreOffice.",
            scores: {
              stability: 7,
              freshness: 8,
              gaming: 8,
              beginner: 7,
              custom: 8,
            },
          },

          {
            id: "garuda",
            name: "Garuda Linux",
            family: "Arch",
            base: "Arch Linux",
            model: "Rolling",
            ver: "Rolling",
            pkg: "pacman + Chaotic-AUR",
            init: "systemd",
            des: ["KDE Dr460nized", "Hyprland", "Sway"],
            skill: "Intermediate",
            ram: "4 GB",
            goals: ["gaming"],
            summary:
              "Flashy, neon-themed Arch distro built for gamers with automatic Btrfs Snapper snapshots on every update and Chaotic-AUR prebuilt packages.",
            pros: [
              "Automatic GRUB-btrfs snapshots save you from bad updates",
              "Chaotic-AUR provides precompiled AUR packages (no slow builds)",
              "Gaming Edition bundles Steam, Lutris, OBS, and performance tweaks",
            ],
            cons: [
              "Heavy RAM footprint & polarizing neon aesthetic",
              "Includes many pre-installed tools some find bloated",
            ],
            software:
              "Steam, Lutris, Chaotic-AUR, Garuda Gamer, Btrfs Assistant.",
            scores: {
              stability: 7,
              freshness: 10,
              gaming: 9,
              beginner: 6,
              custom: 8,
            },
          },

          {
            id: "steamos",
            name: "SteamOS 3",
            family: "Arch",
            base: "Arch (Immutable)",
            model: "Immutable",
            ver: "3.x (Holo)",
            pkg: "Flatpak + Read-Only Root",
            init: "systemd",
            des: ["Gamescope + KDE Plasma"],
            skill: "Beginner",
            ram: "4 GB",
            goals: ["gaming"],
            summary:
              "Valve's custom immutable Arch OS powering the Steam Deck — boots straight into Steam Big Picture with a full KDE desktop mode underneath.",
            pros: [
              "Console-like suspend/resume and seamless Proton integration",
              "Immutable OS prevents accidental breakage",
              "Desktop mode gives full KDE + Flatpak flexibility",
            ],
            cons: [
              "Officially tailored for Steam Deck & select AMD handhelds (use Bazzite for general PCs)",
              "Root filesystem resets on OS updates",
            ],
            software:
              "Steam, Proton, Discover Store (Flatpak), RetroArch/EmuDeck.",
            scores: {
              stability: 9,
              freshness: 7,
              gaming: 10,
              beginner: 9,
              custom: 4,
            },
          },

          {
            id: "tumbleweed",
            name: "openSUSE Tumbleweed",
            family: "openSUSE",
            base: "Independent (SUSE)",
            model: "Rolling",
            ver: "Rolling (tested)",
            pkg: "zypper (.rpm) + Flatpak",
            init: "systemd",
            des: ["KDE Plasma", "GNOME", "Xfce"],
            skill: "Intermediate",
            ram: "2 GB",
            goals: ["dev", "daily", "gaming"],
            summary:
              "The gold standard for reliable rolling releases: every snapshot passes automated openQA testing and pairs with Btrfs + Snapper rollbacks.",
            pros: [
              "Most reliable rolling release thanks to openQA + Snapper rollbacks",
              "Top-tier KDE Plasma integration & YaST admin tools",
              "Fresh kernels and packages without Arch-style manual upkeep",
            ],
            cons: [
              "Large frequent updates can use significant bandwidth",
              "Smaller community mindshare than Ubuntu/Arch",
            ],
            software:
              "zypper, OBS (Open Build Service), Flatpak, Steam, Docker/Podman.",
            scores: {
              stability: 9,
              freshness: 10,
              gaming: 8,
              beginner: 6,
              custom: 8,
            },
          },

          {
            id: "leap",
            name: "openSUSE Leap",
            family: "openSUSE",
            base: "SUSE Enterprise-aligned",
            model: "Fixed",
            ver: "16.0 (supported to 2034)",
            pkg: "zypper (.rpm)",
            init: "systemd",
            des: ["KDE Plasma", "GNOME", "Xfce"],
            skill: "Intermediate",
            ram: "2 GB",
            goals: ["server", "daily"],
            summary:
              "Enterprise-grade fixed release sharing its core with SUSE Linux Enterprise. Leap 16.0 brings PipeWire, SELinux default, and x86-64-v2+ focus.",
            pros: [
              "Ultra-stable enterprise foundation with long support lifecycle",
              "Btrfs Snapper rollbacks & YaST configuration suite",
              "Great bridge between desktop and SUSE servers",
            ],
            cons: [
              "Leap 16 drops 32-bit binary support (impacts legacy 32-bit Wine/Steam unless Flatpak used)",
              "Older desktop packages between releases",
            ],
            software:
              "zypper, Flatpak, Podman, enterprise server stacks, KDE/GNOME.",
            scores: {
              stability: 10,
              freshness: 4,
              gaming: 4,
              beginner: 6,
              custom: 7,
            },
          },

          {
            id: "nixos",
            name: "NixOS",
            family: "Independent",
            base: "Independent Root",
            model: "Source",
            ver: "25.x / Unstable",
            pkg: "Nix (Declarative)",
            init: "systemd",
            des: ["Any (declared in config)"],
            skill: "Advanced",
            ram: "2 GB",
            goals: ["dev", "server"],
            summary:
              "Revolutionary declarative Linux: your entire OS, packages, services, and dotfiles live in one reproducible text file with atomic rollbacks.",
            pros: [
              "100% reproducible setups across multiple machines",
              "Atomic upgrades & instant rollbacks from the boot menu",
              "Zero dependency hell — multiple library versions coexist cleanly",
            ],
            cons: [
              "Steepest learning curve (requires learning the Nix language)",
              "Non-standard filesystem breaks prebuilt third-party binaries without wrappers",
            ],
            software:
              "Nixpkgs (100,000+ packages — largest repo on Linux), Flakes, Home Manager.",
            scores: {
              stability: 10,
              freshness: 9,
              gaming: 6,
              beginner: 1,
              custom: 10,
            },
          },

          {
            id: "void",
            name: "Void Linux",
            family: "Independent",
            base: "Independent Root",
            model: "Rolling",
            ver: "Rolling",
            pkg: "XBPS",
            init: "runit (no systemd)",
            des: ["Xfce", "DIY"],
            skill: "Advanced",
            ram: "512 MB",
            goals: ["dev", "old"],
            summary:
              "Clean, fast, independent rolling distro using the blazing-fast XBPS package manager and lightweight `runit` init instead of systemd.",
            pros: [
              "Incredibly fast boot and package management (XBPS)",
              "systemd-free (uses simple runit supervision)",
              "Offers both glibc and ultra-lean musl editions",
            ],
            cons: [
              "Smaller repository than Debian/Arch",
              "Manual setup and fewer beginner-friendly GUI tools",
            ],
            software: "XBPS packages, Flatpak, Steam (glibc edition), Docker.",
            scores: {
              stability: 8,
              freshness: 8,
              gaming: 6,
              beginner: 3,
              custom: 9,
            },
          },

          {
            id: "gentoo",
            name: "Gentoo Linux",
            family: "Independent",
            base: "Independent Root",
            model: "Source",
            ver: "Rolling (Source)",
            pkg: "Portage (emerge)",
            init: "OpenRC or systemd",
            des: ["DIY"],
            skill: "Advanced",
            ram: "2 GB (8+ GB to compile)",
            goals: ["dev"],
            summary:
              "The ultimate source-based meta-distribution: you compile software tailored to your exact CPU and toggle features via Portage USE flags.",
            pros: [
              "Total control over compile flags, init system, and bloat",
              "Portage USE flags let you strip unused dependencies globally",
              "Deeply educational — teaches how Linux builds from source",
            ],
            cons: [
              "Compiling browsers/kernels takes hours on modest CPUs (binpkgs help)",
              "High maintenance time investment",
            ],
            software:
              "Portage ebuilds + GURU overlay, binary package hosts available.",
            scores: {
              stability: 8,
              freshness: 9,
              gaming: 6,
              beginner: 1,
              custom: 10,
            },
          },

          {
            id: "alpine",
            name: "Alpine Linux",
            family: "Independent",
            base: "Independent Root",
            model: "Fixed",
            ver: "3.21+",
            pkg: "apk",
            init: "OpenRC",
            des: ["Headless / Minimal Xfce"],
            skill: "Advanced",
            ram: "128 MB",
            goals: ["server", "dev", "old"],
            summary:
              "Security-oriented, ultra-lightweight (~8 MB container base) Linux built on `musl libc` and `BusyBox`. The king of Docker containers.",
            pros: [
              "Tiny footprint (ideal for Docker images, routers, and VMs)",
              "Hardened kernel & minimal attack surface",
              "Blazingly fast apk package manager",
            ],
            cons: [
              "musl libc breaks proprietary glibc binaries (Steam, many Electron apps)",
              "Not designed as a mainstream desktop OS",
            ],
            software:
              "Docker/container base images, Nginx, Go/Rust/Python services, WireGuard.",
            scores: {
              stability: 10,
              freshness: 7,
              gaming: 1,
              beginner: 3,
              custom: 8,
            },
          },

          {
            id: "qubes",
            name: "Qubes OS",
            family: "Security/Specialized",
            base: "Fedora + Xen",
            model: "Fixed",
            ver: "4.2+",
            pkg: "DNF / APT (per VM)",
            init: "systemd (per qube)",
            des: ["Xfce (Dom0)"],
            skill: "Advanced",
            ram: "16 GB",
            goals: ["privacy"],
            summary:
              '"Security by compartmentalization": isolates your work, banking, browsing, and untrusted PDFs inside separate Xen virtual machines.',
            pros: [
              "Malware in one browser VM cannot touch your banking or SSH keys",
              "Disposable VMs vanish completely when closed",
              "Routes specific VMs through Tor (Whonix) seamlessly",
            ],
            cons: [
              "Demands 16+ GB RAM and VT-x/VT-d/IOMMU hardware virtualization",
              "Zero 3D gaming / GPU passthrough complexity",
            ],
            software:
              "Runs Fedora, Debian, Whonix, and even Windows inside isolated qubes.",
            scores: {
              stability: 9,
              freshness: 5,
              gaming: 1,
              beginner: 2,
              custom: 7,
            },
          },

          {
            id: "slackware",
            name: "Slackware",
            family: "Independent",
            base: "Independent Root",
            model: "Fixed",
            ver: "15.0 / Current",
            pkg: "slackpkg",
            init: "BSD-style init",
            des: ["KDE Plasma", "Xfce"],
            skill: "Advanced",
            ram: "1 GB",
            goals: ["dev"],
            summary:
              "The oldest surviving Linux distribution (1993), adhering strictly to Unix simplicity, plain-text config, and zero automatic dependency resolution.",
            pros: [
              "Purest Unix-like experience; rock-solid once configured",
              "No systemd; clean BSD-style init scripts",
              "Unchanged core philosophy for 30+ years",
            ],
            cons: [
              "No automatic dependency resolution in core pkgtools",
              "Very slow release cadence (years between major releases)",
            ],
            software:
              "SlackBuilds.org (SBo), KDE, Xfce, standard GNU/dev tools.",
            scores: {
              stability: 10,
              freshness: 3,
              gaming: 3,
              beginner: 2,
              custom: 8,
            },
          },

          {
            id: "puppy",
            name: "Puppy Linux",
            family: "Security/Specialized",
            base: "Ubuntu / Debian / Slackware",
            model: "Fixed",
            ver: "BookwormPup / FossaPup",
            pkg: ".pet + APT",
            init: "BusyBox / SysV",
            des: ["JWM + ROX"],
            skill: "Beginner",
            ram: "512 MB",
            goals: ["old"],
            summary:
              "Ultra-tiny (~400 MB) OS that loads completely into RAM from a USB stick, making 15-year-old computers feel shockingly responsive.",
            pros: [
              "Runs entirely in RAM — blazingly fast on ancient HDDs",
              "Saves sessions back to USB with zero hard-drive install needed",
              "Brings 512 MB–1 GB RAM machines back to life",
            ],
            cons: [
              "Runs as root by default in many editions (non-standard security)",
              "Minimalist UI feels dated compared to modern desktops",
            ],
            software:
              "Lightweight apps (AbiWord, Gnumeric, Pale Moon/Firefox), .pet & APT.",
            scores: {
              stability: 8,
              freshness: 4,
              gaming: 1,
              beginner: 7,
              custom: 6,
            },
          },

          {
            id: "raspbian",
            name: "Raspberry Pi OS",
            family: "Security/Specialized",
            base: "Debian (ARM)",
            model: "Fixed",
            ver: "Trixie-based",
            pkg: "APT (.deb)",
            init: "systemd",
            des: ["PIXEL / Wayfire (Labwc)"],
            skill: "Beginner",
            ram: "512 MB",
            goals: ["server", "old", "dev"],
            summary:
              "The official, hardware-tuned Debian OS for Raspberry Pi single-board computers — powering homelabs, robotics, Pi-hole, and retro consoles.",
            pros: [
              "Tuned specifically for Raspberry Pi GPU, GPIO, and cameras",
              "Massive maker/IoT community and tutorials",
              "Runs headless servers or light desktop smoothly on ARM",
            ],
            cons: [
              "ARM64 architecture means x86-only proprietary apps won't run",
              "SD card storage wears out if logs aren't managed",
            ],
            software:
              "Pi-hole, Home Assistant, Docker ARM, Python GPIO, RetroPie, LibreOffice.",
            scores: {
              stability: 10,
              freshness: 5,
              gaming: 2,
              beginner: 9,
              custom: 7,
            },
          },
        ];

        const FAMC = {
          "Debian/Ubuntu": "#ffd9e3",
          "Fedora/RHEL": "#d4e8ff",
          Arch: "#e6dcff",
          openSUSE: "#d3f3e3",
          Independent: "#fff0bd",
          "Security/Specialized": "#ffdfcb",
        };
        let selId = "ubuntu",
          cmpIds = ["ubuntu", "fedora", "arch", "nixos"];

        /* --- Lineage SVG Clicks --- */
        $$(".ln-node").forEach((g) => {
          g.addEventListener("click", () => {
            if (g.dataset.fam) {
              $("#fFam").value = g.dataset.fam;
              renderGrid();
            }
            if (g.dataset.id) {
              selId = g.dataset.id;
              renderInspector();
              renderGrid();
            }
            document.getElementById("atlas").scrollIntoView();
          });
        });

        /* --- Quiz --- */
        function runQuiz() {
          const exp = $("#qExp").value,
            goal = $("#qGoal").value,
            mod = $("#qModel").value,
            gpu = $("#qGpu").value;
          const scored = DISTROS.map((d) => {
            let s = 0,
              why = [];
            if (d.goals.includes(goal)) {
              s += 40;
              why.push("Built for " + goal);
            }
            if (exp === "beginner" && d.skill === "Beginner") {
              s += 25;
              why.push("Beginner-friendly");
            } else if (exp === "intermediate" && d.skill !== "Advanced") {
              s += 15;
            } else if (exp === "advanced" && d.skill === "Advanced") {
              s += 20;
              why.push("Full power-user control");
            }
            if (mod !== "any" && d.model === mod) {
              s += 20;
              why.push(mod + " release");
            }
            if (gpu === "nvidia" && d.scores.gaming >= 8) {
              s += 12;
              why.push("Strong NVIDIA/GPU support");
            }
            if (
              gpu === "low" &&
              (parseInt(d.ram, 10) <= 2 || d.goals.includes("old"))
            ) {
              s += 18;
              why.push("Low RAM (" + d.ram + ")");
            }
            s += d.scores.stability * 0.5;
            return { d, s, why };
          })
            .sort((a, b) => b.s - a.s)
            .slice(0, 3);

          $("#quizRes").innerHTML = scored
            .map(
              (x, i) => `
    <div class="q-match">
      <div style="font:700 11px var(--mono);color:var(--mint)">Top pick ${i + 1}</div>
      <h4 style="margin:4px 0;font:700 20px var(--display)">${esc(x.d.name)}</h4>
      <div style="font:12px var(--mono);color:var(--muted);margin-bottom:8px">${esc(x.d.family)} · ${esc(x.d.model)}</div>
      <p style="font-size:13.5px;margin:0 0 10px">${esc(x.why.join(" · ") || x.d.summary)}</p>
      <button class="btn ghost" data-open="${x.d.id}">Inspect ${esc(x.d.name)}</button>
    </div>`,
            )
            .join("");
        }
        $("#runQuiz").addEventListener("click", runQuiz);
        $("#quizRes").addEventListener("click", (e) => {
          const b = e.target.closest("button[data-open]");
          if (!b) return;
          selId = b.dataset.open;
          renderInspector();
          renderGrid();
          document.getElementById("atlas").scrollIntoView();
        });
        runQuiz();

        /* --- Atlas Grid & Inspector --- */
        function badgeCls(m) {
          return m === "Rolling"
            ? "rolling"
            : m === "Immutable"
              ? "immutable"
              : m === "Source"
                ? "source"
                : "";
        }
        function renderGrid() {
          const q = $("#fSearch").value.toLowerCase().trim();
          const fam = $("#fFam").value,
            mod = $("#fModel").value,
            sk = $("#fSkill").value;
          const list = DISTROS.filter((d) => {
            if (fam !== "All" && d.family !== fam) return false;
            if (mod !== "All" && d.model !== mod) return false;
            if (sk !== "All" && d.skill !== sk) return false;
            if (
              q &&
              !(
                d.name +
                " " +
                d.base +
                " " +
                d.pkg +
                " " +
                d.des.join(" ") +
                " " +
                d.summary
              )
                .toLowerCase()
                .includes(q)
            )
              return false;
            return true;
          });
          $("#atlasCount").textContent =
            `${list.length} of ${DISTROS.length} shown`;
          $("#distroGrid").innerHTML =
            list
              .map((d) => {
                const inCmp = cmpIds.includes(d.id);
                return `<div class="d-card ${d.id === selId ? "active" : ""}" data-id="${d.id}" style="--f:${FAMC[d.family] || "#eee"}">
      <div class="d-top"><h3>${esc(d.name)}</h3><span class="badge ${badgeCls(d.model)}">${esc(d.model)}</span></div>
      <div class="d-meta">${esc(d.family)} · ${esc(d.ver)}</div>
      <div style="font-size:13px;color:var(--muted)">${esc(d.summary.slice(0, 92))}…</div>
      <div class="d-foot"><span>${esc(d.skill)} · ${esc(d.ram)}</span><button class="cmp-chk ${inCmp ? "on" : ""}" data-cmp="${d.id}">${inCmp ? "✓ Comparing" : "+ Compare"}</button></div>
    </div>`;
              })
              .join("") ||
            '<p style="color:var(--muted)">No distributions match those filters.</p>';
        }
        function renderInspector() {
          const d = DISTROS.find((x) => x.id === selId) || DISTROS[0];
          $("#inspector").innerHTML = `
    <div style="font:600 11px var(--mono);color:var(--mint)">${esc(d.family)}</div>
    <h3>${esc(d.name)}</h3>
    <div style="font:12px var(--mono);color:var(--muted);margin-bottom:10px">Base: ${esc(d.base)} · Release: ${esc(d.ver)}</div>
    <p style="font-size:14px;margin:0 0 12px">${esc(d.summary)}</p>
    <div class="kv-grid">
      <div class="kv"><small>Package Manager</small>${esc(d.pkg)}</div>
      <div class="kv"><small>Init System</small>${esc(d.init)}</div>
      <div class="kv"><small>Desktops</small>${esc(d.des.join(", "))}</div>
      <div class="kv"><small>Min RAM / Skill</small>${esc(d.ram)} · ${esc(d.skill)}</div>
    </div>
    <h4 style="margin:12px 0 4px;font:700 13px var(--mono);color:var(--mint)">Pros</h4>
    <ul class="pc-list pros">${d.pros.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    <h4 style="margin:10px 0 4px;font:700 13px var(--mono);color:var(--coral)">Cons</h4>
    <ul class="pc-list cons">${d.cons.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
    <h4 style="margin:10px 0 4px;font:700 13px var(--mono);color:var(--sky)">Supported software</h4>
    <p style="font-size:13.5px;margin:0;color:var(--muted)">${esc(d.software)}</p>
  `;
        }
        $("#distroGrid").addEventListener("click", (e) => {
          const cb = e.target.closest("button[data-cmp]");
          if (cb) {
            e.stopPropagation();
            const id = cb.dataset.cmp;
            if (cmpIds.includes(id)) {
              if (cmpIds.length > 1) cmpIds = cmpIds.filter((x) => x !== id);
            } else {
              if (cmpIds.length >= 4) cmpIds.shift();
              cmpIds.push(id);
            }
            renderGrid();
            renderCompare();
            return;
          }
          const card = e.target.closest(".d-card");
          if (card) {
            selId = card.dataset.id;
            renderGrid();
            renderInspector();
          }
        });
        ["#fSearch", "#fFam", "#fModel", "#fSkill"].forEach((s) =>
          $(s).addEventListener("input", renderGrid),
        );
        renderGrid();
        renderInspector();

        /* --- Comparison Matrix & SVG Radar --- */
        const CMP_COLORS = ["#2b7a63", "#2d68a3", "#a07410", "#b0405a"];
        const AXES = [
          ["stability", "Stability"],
          ["freshness", "Freshness"],
          ["gaming", "Gaming"],
          ["beginner", "Beginner"],
          ["custom", "Custom"],
        ];
        function renderCompare() {
          $("#cmpPickers").innerHTML = [0, 1, 2, 3]
            .map((slot) => {
              const cur = cmpIds[slot] || "";
              return `<select data-slot="${slot}" aria-label="Compare slot ${slot + 1}">
      <option value="">— Slot ${slot + 1} (None) —</option>
      ${DISTROS.map((d) => `<option value="${d.id}" ${d.id === cur ? "selected" : ""}>${esc(d.name)}</option>`).join("")}
    </select>`;
            })
            .join("");

          const active = cmpIds
            .map((id) => DISTROS.find((d) => d.id === id))
            .filter(Boolean);
          const cx = 150,
            cy = 145,
            R = 98,
            n = AXES.length;
          let svg = "";
          [2, 4, 6, 8, 10].forEach((lvl) => {
            const pts = AXES.map((_, i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / n,
                r = R * (lvl / 10);
              return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
            }).join(" ");
            svg += `<polygon points="${pts}" fill="none" stroke="#ddd4f2" stroke-width="1"/>`;
          });
          AXES.forEach((ax, i) => {
            const a = -Math.PI / 2 + (i * 2 * Math.PI) / n,
              x2 = cx + R * Math.cos(a),
              y2 = cy + R * Math.sin(a);
            const lx = cx + (R + 18) * Math.cos(a),
              ly = cy + (R + 18) * Math.sin(a);
            svg += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#ddd4f2"/>`;
            svg += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" fill="#6b6688" font-size="10.5" text-anchor="middle" font-family="JetBrains Mono">${ax[1]}</text>`;
          });
          active.forEach((d, idx) => {
            const col = CMP_COLORS[idx % 4];
            const pts = AXES.map((ax, i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / n,
                r = R * (d.scores[ax[0]] / 10);
              return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
            }).join(" ");
            svg += `<polygon points="${pts}" fill="${col}26" stroke="${col}" stroke-width="2"/>`;
          });
          $("#radarSvg").innerHTML = svg;
          $("#radarLegend").innerHTML = active
            .map(
              (d, i) =>
                `<span style="color:${CMP_COLORS[i % 4]}">■ ${esc(d.name)}</span>`,
            )
            .join("");

          const rows = [
            ["Base", (d) => d.base],
            ["Release Model", (d) => d.model],
            ["Latest Version", (d) => d.ver],
            ["Package Manager", (d) => d.pkg],
            ["Init System", (d) => d.init],
            ["Desktops", (d) => d.des.join(", ")],
            ["Skill Level", (d) => d.skill],
            ["Min RAM", (d) => d.ram],
            ["Top Pro", (d) => d.pros[0]],
            ["Main Con", (d) => d.cons[0]],
          ];
          $("#cmpTable").innerHTML =
            `<thead><tr><th>Attribute</th>${active.map((d, i) => `<th style="color:${CMP_COLORS[i % 4]}">${esc(d.name)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((r) => `<tr><td><b>${r[0]}</b></td>${active.map((d) => `<td>${esc(r[1](d))}</td>`).join("")}</tr>`).join("")}</tbody>`;
        }
        $("#cmpPickers").addEventListener("change", (e) => {
          const sel = e.target;
          if (sel.tagName !== "SELECT") return;
          const vals = $$("#cmpPickers select")
            .map((s) => s.value)
            .filter(Boolean);
          cmpIds = [...new Set(vals)];
          if (!cmpIds.length) cmpIds = ["ubuntu"];
          renderGrid();
          renderCompare();
        });
        renderCompare();

        /* --- Package Manager Rosetta Stone --- */
        const ROS = {
          "Update system": [
            ["APT (Debian/Ubuntu/Mint)", "sudo apt update && sudo apt upgrade"],
            ["DNF (Fedora/Rocky)", "sudo dnf upgrade --refresh"],
            ["Pacman (Arch/CachyOS)", "sudo pacman -Syu"],
            ["Zypper (openSUSE)", "sudo zypper dup (Tumbleweed) / up (Leap)"],
            ["XBPS (Void)", "sudo xbps-install -Su"],
            ["APK (Alpine)", "sudo apk update && sudo apk upgrade"],
            ["Nix (NixOS)", "sudo nixos-rebuild switch --upgrade"],
            [
              "Portage (Gentoo)",
              "sudo emerge --sync && sudo emerge -uDN @world",
            ],
            ["Flatpak (Universal)", "flatpak update"],
          ],
          "Install a package": [
            ["APT", "sudo apt install pkg"],
            ["DNF", "sudo dnf install pkg"],
            ["Pacman", "sudo pacman -S pkg"],
            ["Zypper", "sudo zypper install pkg"],
            ["XBPS", "sudo xbps-install pkg"],
            ["APK", "sudo apk add pkg"],
            ["Nix", "nix-shell -p pkg (or add to configuration.nix)"],
            ["Portage", "sudo emerge pkg"],
            ["Flatpak", "flatpak install flathub app.id"],
          ],
          "Remove a package": [
            ["APT", "sudo apt remove pkg"],
            ["DNF", "sudo dnf remove pkg"],
            ["Pacman", "sudo pacman -Rns pkg"],
            ["Zypper", "sudo zypper remove pkg"],
            ["XBPS", "sudo xbps-remove -R pkg"],
            ["APK", "sudo apk del pkg"],
            ["Nix", "Remove from config & nixos-rebuild switch"],
            ["Portage", "sudo emerge --depclean pkg"],
            ["Flatpak", "flatpak uninstall app.id"],
          ],
          "Search packages": [
            ["APT", "apt search term"],
            ["DNF", "dnf search term"],
            ["Pacman", "pacman -Ss term"],
            ["Zypper", "zypper search term"],
            ["XBPS", "xbps-query -Rs term"],
            ["APK", "apk search term"],
            ["Nix", "nix search nixpkgs term"],
            ["Portage", "emerge --search term"],
            ["Flatpak", "flatpak search term"],
          ],
          "Clean unused cache": [
            ["APT", "sudo apt autoremove && sudo apt clean"],
            ["DNF", "sudo dnf autoremove && sudo dnf clean all"],
            ["Pacman", "sudo pacman -Sc"],
            ["Zypper", "sudo zypper clean"],
            ["XBPS", "sudo xbps-remove -Oo"],
            ["APK", "sudo apk cache clean"],
            ["Nix", "sudo nix-collect-garbage -d"],
            ["Portage", "sudo eclean-dist -d"],
            ["Flatpak", "flatpak uninstall --unused"],
          ],
          "Package info": [
            ["APT", "apt show pkg"],
            ["DNF", "dnf info pkg"],
            ["Pacman", "pacman -Si pkg"],
            ["Zypper", "zypper info pkg"],
            ["XBPS", "xbps-query -R pkg"],
            ["APK", "apk info pkg"],
            ["Nix", "nix-env -qaP pkg"],
            ["Portage", "emerge --search pkg  (or equery meta pkg)"],
            ["Flatpak", "flatpak info app.id"],
          ],
          "List installed": [
            ["APT", "apt list --installed"],
            ["DNF", "dnf list --installed"],
            ["Pacman", "pacman -Q  (explicit only: -Qe)"],
            ["Zypper", "zypper search -i"],
            ["XBPS", "xbps-query -l"],
            ["APK", "apk info"],
            ["Nix", "nix-env -q"],
            ["Portage", "qlist -I"],
            ["Flatpak", "flatpak list"],
          ],
          "Who owns this file?": [
            ["APT", "dpkg -S /path/to/file"],
            ["DNF", "rpm -qf /path/to/file"],
            ["Pacman", "pacman -Qo /path/to/file"],
            ["Zypper", "rpm -qf /path/to/file"],
            ["XBPS", "xbps-query -o /path/to/file"],
            ["APK", "apk info -W /path/to/file"],
            ["Nix", "nix-locate /path/to/file"],
            ["Portage", "qfile /path/to/file"],
            [
              "Flatpak",
              "Apps are sandboxed; use flatpak info --show-location app.id",
            ],
          ],
        };
        let rosAct = "Update system";
        $("#rosActions").innerHTML = Object.keys(ROS)
          .map(
            (k) =>
              `<button class="chip ${k === rosAct ? "on" : ""}">${k}</button>`,
          )
          .join("");
        function renderRos() {
          $("#rosGrid").innerHTML = ROS[rosAct]
            .map(
              (r) =>
                `<div class="ros-card"><small>${esc(r[0])}</small><code>${esc(r[1])}</code></div>`,
            )
            .join("");
        }
        $("#rosActions").addEventListener("click", (e) => {
          const b = e.target.closest(".chip");
          if (!b) return;
          rosAct = b.textContent;
          $$("#rosActions .chip").forEach((x) =>
            x.classList.toggle("on", x === b),
          );
          renderRos();
        });
        renderRos();

        /* --- Desktop Environments & Init --- */
        const DES = [
          [
            "GNOME",
            "Modern, distraction-free workflow with virtual workspaces, touchpad gestures, and clean Wayland support.",
            "Ubuntu, Fedora Workstation, Debian, Silverblue",
            "~900 MB–1.2 GB RAM",
            "High polish, great HiDPI; fewer built-in tweaks without Extensions.",
          ],
          [
            "KDE Plasma 6",
            "Hyper-customizable, Windows-familiar layout with Dolphin file manager, fractional scaling, and HDR/VRR gaming support.",
            "Fedora KDE, Bazzite, CachyOS, Tumbleweed, Kubuntu",
            "~800 MB–1.1 GB RAM",
            "Unmatched settings & gaming features; can feel overwhelming at first.",
          ],
          [
            "COSMIC (System76)",
            "Brand-new Rust-written Wayland desktop with native auto-tiling windows, workspaces, and snappy performance.",
            "Pop!_OS 26.04 LTS, Fedora COSMIC Atomic",
            "~700–950 MB RAM",
            "Fast, memory-safe, built-in tiling; younger ecosystem than GNOME/KDE.",
          ],
          [
            "Cinnamon",
            "Traditional taskbar + start menu desktop built by the Linux Mint team for effortless Windows-to-Linux transition.",
            "Linux Mint, Fedora Cinnamon Spin",
            "~700–900 MB RAM",
            "Super intuitive and lightweight; Wayland support still catching up.",
          ],
          [
            "Xfce",
            "Battle-tested, ultra-reliable modular desktop that stays fast on older laptops without sacrificing usability.",
            "MX Linux, Xubuntu, Kali Linux, Void",
            "~450–650 MB RAM",
            "Low RAM, rock-solid; conservative visuals and X11-centric.",
          ],
          [
            "Hyprland / Sway",
            "Keyboard-driven dynamic tiling Wayland compositors for power users who want zero mouse wasted motion.",
            "Arch, EndeavourOS, CachyOS, Garuda",
            "~300–500 MB RAM",
            "Blazing speed & eye candy; requires editing config files.",
          ],
          [
            "Init: systemd vs OpenRC vs runit",
            "systemd (95% of distros) unifies services, timers, and journald logs. OpenRC (Gentoo/Alpine) and runit (Void) offer simpler, modular Unix-style supervision.",
            "systemd: Ubuntu/Fedora/Arch · OpenRC: Alpine/Gentoo · runit: Void",
            "N/A",
            "systemd has universal docs & tooling; OpenRC/runit are lighter and simpler.",
          ],
          [
            "Budgie",
            "Polished GNOME-stack desktop with a tidy panel and Raven side drawer; now moving to Wayland.",
            "Ubuntu Budgie, Solus, Fedora Budgie Spin",
            "~800 MB-1 GB RAM",
            "Friendly and tidy; smaller community than GNOME or KDE.",
          ],
          [
            "MATE",
            "Continuation of classic GNOME 2: traditional panels, fast and very stable.",
            "Ubuntu MATE, Linux Mint MATE, Fedora MATE Spin",
            "~500-700 MB RAM",
            "Familiar and light; X11-first and visually dated.",
          ],
          [
            "LXQt",
            "Very light Qt desktop with a clean, Windows-like layout for tired hardware.",
            "Lubuntu, Fedora LXQt Spin, Arch",
            "~350-500 MB RAM",
            "Tiny footprint; fewer polish and integration features.",
          ],
        ];
        let deCur = 0;
        $("#deTabs").innerHTML = DES.map(
          (d, i) =>
            `<button class="chip ${i === 0 ? "on" : ""}" data-i="${i}">${esc(d[0])}</button>`,
        ).join("");
        function renderDE() {
          const d = DES[deCur];
          $("#deDetail").innerHTML =
            `<h3 style="margin:0 0 6px;font:700 22px var(--display)">${esc(d[0])}</h3>
    <p style="margin:0 0 10px">${esc(d[1])}</p>
    <div style="font:13px var(--mono);color:var(--sky);margin-bottom:6px">Flagship Distros: ${esc(d[2])}</div>
    <div style="font:13px var(--mono);color:var(--amber);margin-bottom:6px">Idle Footprint: ${esc(d[3])}</div>
    <div style="font-size:14px;color:var(--muted)"><b>Trade-off:</b> ${esc(d[4])}</div>`;
        }
        $("#deTabs").addEventListener("click", (e) => {
          const b = e.target.closest(".chip");
          if (!b) return;
          deCur = +b.dataset.i;
          $$("#deTabs .chip").forEach((x) => x.classList.toggle("on", x === b));
          renderDE();
        });
        renderDE();

        /* --- Legend, release models, checklist --- */
        $("#famLegend").innerHTML = Object.entries(FAMC)
          .map(
            ([f, c]) =>
              `<button class="lg" data-f="${f}"><i style="background:${c}"></i>${f}</button>`,
          )
          .join("");
        $("#famLegend").addEventListener("click", (e) => {
          const b = e.target.closest(".lg");
          if (!b) return;
          const cur = $("#fFam").value;
          $("#fFam").value = cur === b.dataset.f ? "All" : b.dataset.f;
          renderGrid();
        });
        const MOD = [
          [
            "Fixed / LTS",
            "Big versions land on a schedule (every 6 months, or every 2 years for LTS). Between them you only get security and bug fixes.",
            "You want a machine that behaves the same next year, or you run a server.",
            "You need the newest kernel or Mesa for brand-new hardware on day one.",
            "sudo apt update && sudo apt upgrade",
          ],
          [
            "Rolling",
            "There are no versions. Packages flow in continuously, so you always run something close to upstream.",
            "You like current software, you game on new GPUs, and you can read a news post before updating.",
            "You can\u2019t afford a surprise on the day you need to work.",
            "sudo pacman -Syu",
          ],
          [
            "Immutable / Atomic",
            "The base system is a read-only image. Updates swap whole images, and the previous one stays bootable.",
            "You want updates that can\u2019t half-finish, with a one-step rollback.",
            "You constantly edit files under /usr or install low-level system packages.",
            "rpm-ostree upgrade  (then reboot)",
          ],
          [
            "Source / Declarative",
            "You build from source (Gentoo) or describe the whole machine in a config file (NixOS) and rebuild from it.",
            "You want total control, or an entire setup you can rebuild from one file.",
            "You want to learn the basics first; the first weeks are steep.",
            "sudo nixos-rebuild switch --upgrade",
          ],
        ];
        let mi = 0;
        $("#modTabs").innerHTML = MOD.map(
          (m, i) =>
            `<button class="chip ${i ? "" : "on"}" data-i="${i}">${m[0]}</button>`,
        ).join("");
        function drawMod() {
          const m = MOD[mi];
          $("#modDetail").innerHTML =
            `<h3 style="margin:0 0 8px;font:700 24px var(--display)">${esc(m[0])}</h3><p style="margin:0 0 14px">${esc(m[1])}</p><div class="two"><div class="pick yes"><b>Pick it if</b>${esc(m[2])}</div><div class="pick no"><b>Skip it if</b>${esc(m[3])}</div></div><div class="ros-card" style="margin-top:14px"><small>Typical update command</small><code>${esc(m[4])}</code></div>`;
        }
        $("#modTabs").addEventListener("click", (e) => {
          const b = e.target.closest(".chip");
          if (!b) return;
          mi = +b.dataset.i;
          $$("#modTabs .chip").forEach((x) =>
            x.classList.toggle("on", x === b),
          );
          drawMod();
        });
        drawMod();
        const CK = [
          [
            "Back up what matters",
            "Copy documents, browser profiles and your <code>~/.ssh</code> keys to an external drive. Installing can erase a whole disk.",
          ],
          [
            "Note your hardware",
            "Write down your GPU, Wi-Fi chip and whether Secure Boot is on. A live session shows gaps: <code>lspci -k</code>.",
          ],
          [
            "Download from the official site",
            "Use the project\u2019s own download page, not a mirror you can\u2019t vouch for.",
          ],
          [
            "Verify the checksum",
            "<code>sha256sum distro.iso</code> must match the published hash exactly.",
          ],
          [
            "Write the USB stick",
            "Fedora Media Writer, balenaEtcher or Ventoy. Or <code>sudo dd if=distro.iso of=/dev/sdX bs=4M status=progress</code>; double-check <code>sdX</code> first.",
          ],
          [
            "Try the live session",
            "Test Wi-Fi, sound, suspend, brightness and external displays before you commit.",
          ],
          [
            "Plan your partitions",
            "Dual-booting? Shrink Windows from inside Windows first. Consider a separate <code>/home</code> so upgrades never touch your files.",
          ],
          [
            "Update, then snapshot",
            "After the first boot: update, install GPU drivers, enable the firewall, and set up Timeshift or Btrfs snapshots.",
          ],
        ];
        $("#ckList").innerHTML = CK.map(
          (c, i) =>
            `<label class="ck"><input type="checkbox" data-i="${i}"><span><b>${esc(c[0])}</b><em>${c[1]}</em></span></label>`,
        ).join("");
        $("#ckList").addEventListener("change", (e) => {
          const n = $$("#ckList input:checked").length;
          $$("#ckList .ck").forEach((l) =>
            l.classList.toggle("done", l.querySelector("input").checked),
          );
          $("#ckTxt").textContent = `${n} of ${CK.length} done`;
          $("#ckBar").style.width = (n / CK.length) * 100 + "%";
          if (n === CK.length) toast("Ready to install");
        });
      })();

