// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    
    /* ---------- EPIC SEAMLESS LOADER ---------- */
    // Hide text and scroll initially so we only see the video "loading" effect
    gsap.set(".hero-content", { opacity: 0 });
    gsap.set(".hero-scroll", { opacity: 0 });
    
    // Zoom in the hero video for the loader state
    gsap.set(".hero-video-wrap", { scale: 1.4 });

    const tlLoader = gsap.timeline({
        onComplete: () => {
            document.getElementById("loader").style.display = "none";
            document.body.classList.remove("loading");
            initScrollAnimations();
        }
    });

    // Wait 1.5 seconds for the user to see the "ASADA" loader text over the video
    tlLoader.to({}, { duration: 1.5 });

    // Fade out "ASADA" text
    tlLoader.to(".loader-text", {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut"
    }, "zoomOut");

    // Seamlessly zoom out the hero video to 1.0, pulling the user into the page
    tlLoader.to(".hero-video-wrap", {
        scale: 1,
        duration: 2,
        ease: "power4.inOut"
    }, "zoomOut");

    // Bring in the Home text
    tlLoader.to(".hero-content", { opacity: 1, duration: 0.1 }, "-=1.0");
    tlLoader.from(".hero-title .line-inner", {
        yPercent: 110,
        stagger: 0.15,
        duration: 1.4,
        ease: "power4.out"
    }, "-=1.0")
    .from(".hero-tag", { opacity: 0, y: 20, duration: 1 }, "-=0.8")
    .to(".hero-scroll", { opacity: 1, duration: 0.1 }, "-=0.8")
    .from(".hero-scroll", { y: 20, duration: 1 }, "-=0.8");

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

        // Image/Video Container Masks - Premium Reveal with Inner Scale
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
                duration: 1.6,
                ease: "power4.inOut"
            });

            if (media) {
                tl.fromTo(media, {
                    scale: 1.15
                }, {
                    scale: 1,
                    duration: 2,
                    ease: "power3.out"
                }, "-=1.3");
            }
        });

        // Text slide up - Refined easing and dynamic delays
        document.querySelectorAll(".gs-up").forEach(el => {
            let delay = 0;
            if (el.classList.contains("delay-1")) delay = 0.15;
            if (el.classList.contains("delay-2")) delay = 0.3;
            if (el.classList.contains("delay-3")) delay = 0.45;

            gsap.from(el, {
                y: 40,
                opacity: 0,
                duration: 1.4,
                delay: delay,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 95%"
                }
            });
        });

        // Fade Ins - Added subtle lift
        document.querySelectorAll(".gs-fade").forEach(el => {
            gsap.from(el, {
                opacity: 0,
                y: 15,
                duration: 1.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 95%"
                }
            });
        });

        // Services lines - Staggered entrance
        const servicesList = document.querySelector(".services-list");
        if (servicesList) {
            gsap.from(".gs-line", {
                opacity: 0,
                x: -20,
                duration: 1.2,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: servicesList,
                    start: "top 85%"
                }
            });
        }
    }
});
