// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    
    /* ---------- EPIC SEAMLESS LOADER ---------- */
    // Hide scroll and navbar initially
    gsap.set(".hero-scroll", { opacity: 0 });
    gsap.set("#navbar", { opacity: 0, y: -20 });
    
    // Zoom in the hero video for the loader state
    gsap.set(".hero-video-wrap", { scale: 1.3 });

    const tlLoader = gsap.timeline({
        onComplete: () => {
            const loaderEl = document.getElementById("loader");
            if (loaderEl) loaderEl.style.display = "none";
            document.body.classList.remove("loading");
            initScrollAnimations();
        }
    });

    // 1. Fade in and slightly scale up the Logo over the zoomed video
    tlLoader.to(".loader-logo", {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out"
    });

    // Hold it for a moment
    tlLoader.to({}, { duration: 0.8 });

    // 2. Fade out the Logo AND start zooming out the video
    tlLoader.addLabel("zoomOut");
    tlLoader.to(".loader-logo", {
        opacity: 0,
        scale: 1.05,
        duration: 0.8,
        ease: "power2.inOut"
    }, "zoomOut");

    // Seamlessly zoom out the hero video to 1.0, pulling the user into the page
    tlLoader.to(".hero-video-wrap", {
        scale: 1,
        duration: 2.2,
        ease: "power4.inOut"
    }, "zoomOut");

    // 3. Bring in the Navbar
    tlLoader.to("#navbar", { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        ease: "power3.out" 
    }, "-=1.2");

    // 4. Bring in the Scroll Indicator
    tlLoader.to(".hero-scroll", { opacity: 1, duration: 0.1 }, "-=1.0")
            .fromTo(".hero-scroll", { y: 20 }, { y: 0, duration: 1, ease: "power3.out" }, "-=1.0");

    /* ---------- NAVBAR ON SCROLL ---------- */
    const navbar = document.getElementById("navbar");
    let lastScroll = 0;
    
    window.addEventListener("scroll", () => {
        let currentScroll = window.scrollY;
        
        if (currentScroll > lastScroll && currentScroll > 200) {
            navbar.classList.add("hidden");
        } else {
            navbar.classList.remove("hidden");
        }
        lastScroll = currentScroll;
    });

    /* ---------- FULLSCREEN MENU ---------- */
    const menuToggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("fullscreen-menu");
    const menuBg = document.querySelector(".menu-bg");
    const menuLinks = document.querySelectorAll(".menu-link-wrap .menu-link");
    const menuFooter = document.querySelectorAll(".menu-col");

    let isMenuOpen = false;
    const tlMenu = gsap.timeline({ paused: true });

    tlMenu.to(menu, { display: "block", duration: 0 })
          .to(menuBg, {
              clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
              duration: 1.0,
              ease: "power4.inOut"
          })
          .from(menuLinks, {
              yPercent: 120,
              stagger: 0.05,
              duration: 0.8,
              ease: "power4.out"
          }, "-=0.5")
          .from(menuFooter, {
              opacity: 0,
              y: 20,
              stagger: 0.1,
              duration: 0.8,
              ease: "power3.out"
          }, "-=0.6");

    menuToggle.addEventListener("click", () => {
        isMenuOpen = !isMenuOpen;
        menuToggle.classList.toggle("open");
        
        if (isMenuOpen) {
            document.body.classList.add("menu-open");
            document.body.style.overflow = "hidden";
            tlMenu.play();
        } else {
            document.body.classList.remove("menu-open");
            document.body.style.overflow = "";
            tlMenu.reverse();
        }
    });

    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            isMenuOpen = false;
            menuToggle.classList.remove("open");
            document.body.classList.remove("menu-open");
            document.body.style.overflow = "";
            tlMenu.reverse();
        });
    });

    /* ---------- EPIC SCROLL ANIMATIONS ---------- */
    function initScrollAnimations() {
        // Hero Parallax Video
        gsap.to(".gs-parallax-hero", {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        // Parallax Media
        document.querySelectorAll(".gs-parallax").forEach(media => {
            gsap.to(media, {
                yPercent: 15,
                ease: "none",
                scrollTrigger: {
                    trigger: media.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        });

        // Image/Video Container Masks - Premium Reveal with Inner Scale & Blur
        document.querySelectorAll(".gs-mask").forEach(mask => {
            const media = mask.querySelector("img, video");
            
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: mask,
                    start: "top 85%"
                }
            });

            tl.fromTo(mask, {
                clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
            }, {
                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                duration: 1.0,
                ease: "power3.inOut"
            });

            if (media) {
                tl.fromTo(media, {
                    scale: 1.15,
                    filter: "blur(8px)"
                }, {
                    scale: 1,
                    filter: "blur(0px)",
                    duration: 1.4,
                    ease: "power2.out"
                }, "-=0.8");
            }
        });

        // Text slide up - Hyper Premium Blur & 3D Fold
        document.querySelectorAll(".gs-up").forEach(el => {
            let delay = 0;
            if (el.classList.contains("delay-1")) delay = 0.1;
            if (el.classList.contains("delay-2")) delay = 0.2;
            if (el.classList.contains("delay-3")) delay = 0.3;

            gsap.fromTo(el, {
                y: 30,
                opacity: 0,
                filter: "blur(8px)",
                rotationX: -10, // Subtle 3D fold
                transformOrigin: "top center"
            }, {
                y: 0,
                opacity: 1,
                filter: "blur(0px)",
                rotationX: 0,
                duration: 1.0,
                delay: delay,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 95%"
                }
            });
        });

        // Fade Ins - Soft Blur Lift
        document.querySelectorAll(".gs-fade").forEach(el => {
            gsap.fromTo(el, {
                opacity: 0,
                y: 15,
                filter: "blur(6px)"
            }, {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1.0,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 95%"
                }
            });
        });

        // Services lines - Staggered Blur Slide
        const servicesList = document.querySelector(".services-list");
        if (servicesList) {
            gsap.fromTo(".gs-line", {
                opacity: 0,
                x: -20,
                filter: "blur(8px)"
            }, {
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
                duration: 0.8,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: servicesList,
                    start: "top 85%"
                }
            });
        }
    }
});
