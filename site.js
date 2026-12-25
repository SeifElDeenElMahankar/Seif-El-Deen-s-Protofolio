/* Seif El-Deen Portfolio — motion layer (no dependencies, dark only). */
(function () {
    "use strict";

    var root = document.documentElement;
    var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    var reduced = reduceQuery.matches;
    var raf = window.requestAnimationFrame || function (cb) { return window.setTimeout(cb, 16); };
    var now = function () {
        return window.performance && window.performance.now
            ? window.performance.now()
            : Date.now();
    };
    var clamp = function (value, min, max) {
        return Math.min(max, Math.max(min, value));
    };

    function setup() {
        var doc = document.documentElement;

        /* ---------- scroll reveal ---------- */
        var REVEAL = [
            "main > .hi",
            "main > h3",
            "main > p",
            "main > ul",
            "main > .Card_fe",
            ".FieldsGrid > .Card_fe",
            ".Timeline li",
            "main > section > .Card",
            ".ContactGrid > .ContactCard",
            ".masonry > .like_card",
            ".ContactUs_D",
            ".email",
            ".ContactPanel"
        ].join(",");

        var nodes = Array.prototype.slice.call(document.querySelectorAll(REVEAL))
            .filter(function (node) {
                return node.classList.contains("ContactPanel") || !node.closest(".ContactPanel");
            });

        if (reduced || !("IntersectionObserver" in window)) {
            nodes.forEach(function (node) {
                node.classList.add("is-in");
            });
        } else {
            var counters = new WeakMap();

            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-in");
                    observer.unobserve(entry.target);
                });
            }, {
                threshold: 0.05,
                rootMargin: "0px 0px -6% 0px"
            });

            nodes.forEach(function (node) {
                var parent = node.parentElement;
                var index = parent ? (counters.get(parent) || 0) : 0;
                node.style.setProperty("--rv-delay", Math.min(index, 5) * 70 + "ms");
                if (parent) counters.set(parent, index + 1);
                observer.observe(node);
            });
        }

        /* ---------- progress bar, header, hero parallax, timeline rail ---------- */
        var header = document.querySelector(".SiteHeader");
        var bar = document.createElement("div");
        bar.className = "ScrollProgress";
        bar.setAttribute("aria-hidden", "true");
        document.body.appendChild(bar);

        var heroImg = document.querySelector(".hero-img");
        var timeline = document.querySelector(".TimelineSection");
        var maxScroll = 1;
        var queued = false;
        var lastY = window.scrollY || doc.scrollTop || 0;
        var suppressHideUntil = 0;

        function measure() {
            maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
        }

        function update() {
            queued = false;

            var y = window.scrollY || doc.scrollTop || 0;
            var vh = window.innerHeight || doc.clientHeight;

            bar.style.transform = "scaleX(" + clamp(y / maxScroll, 0, 1).toFixed(4) + ")";

            if (header) {
                header.classList.toggle("is-scrolled", y > 24);

                if (reduced) {
                    header.classList.remove("is-hidden");
                } else if (y <= 96 || y < lastY - 1.5 || now() < suppressHideUntil) {
                    header.classList.remove("is-hidden");
                } else if (y > lastY + 2 && y > 240) {
                    header.classList.add("is-hidden");
                }
            }

            if (heroImg && !reduced) {
                heroImg.style.setProperty("--parallax-y", Math.min(44, y * 0.055).toFixed(2) + "px");
            }

            if (timeline) {
                if (reduced) {
                    timeline.style.removeProperty("--tl-progress");
                } else {
                    var rect = timeline.getBoundingClientRect();
                    var startLine = vh * 0.8;
                    var endLine = vh * 0.32;
                    var span = rect.height + (startLine - endLine);
                    var progress = span > 0 ? clamp((startLine - rect.top) / span, 0, 1) : 0;
                    timeline.style.setProperty("--tl-progress", progress.toFixed(4));
                }
            }

            lastY = y;
        }

        function requestUpdate() {
            if (queued) return;
            queued = true;
            raf(update);
        }

        window.addEventListener("scroll", requestUpdate, { passive: true });
        window.addEventListener("resize", function () {
            measure();
            update();
        });
        window.addEventListener("load", function () {
            measure();
            update();
        });

        if (header) {
            header.addEventListener("focusin", function () {
                header.classList.remove("is-hidden");
            });
        }

        document.addEventListener("click", function (event) {
            var target = event.target;
            var link = target && target.closest ? target.closest('a[href^="#"]') : null;
            if (!link) return;
            suppressHideUntil = now() + 900;
            if (header) header.classList.remove("is-hidden");
        }, true);

        measure();
        update();

        /* ---------- field ring number count-up ---------- */
        var counters = Array.prototype.slice.call(document.querySelectorAll(".RingValue[data-count]"));
        var animateCounter = function (el) {
            var target = parseInt(el.getAttribute("data-count"), 10) || 0;
            if (reduced) {
                el.innerHTML = target + "<small>%</small>";
                return;
            }
            var start = 0;
            var duration = 1400;
            var t0 = null;
            var step = function (ts) {
                if (t0 === null) t0 = ts;
                var p = Math.min(1, (ts - t0) / duration);
                var eased = 1 - Math.pow(1 - p, 3);
                var val = Math.round(eased * target);
                el.innerHTML = val + "<small>%</small>";
                if (p < 1) {
                    raf(step);
                } else {
                    el.innerHTML = target + "<small>%</small>";
                }
            };
            raf(step);
        };

        if (counters.length) {
            if (reduced || !("IntersectionObserver" in window)) {
                counters.forEach(function (el) {
                    var t = el.getAttribute("data-count");
                    if (t) el.innerHTML = t + "<small>%</small>";
                });
            } else {
                counters.forEach(function (el) {
                    el.innerHTML = "0<small>%</small>";
                });
                var counterObs = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (!entry.isIntersecting) return;
                        animateCounter(entry.target);
                        counterObs.unobserve(entry.target);
                    });
                }, { threshold: 0.35 });
                counters.forEach(function (el) { counterObs.observe(el); });
            }
        }


        /* ---------- live reduced-motion toggle ---------- */
        var onReduceChange = function () {
            reduced = reduceQuery.matches;
            if (reduced) {
                nodes.forEach(function (node) {
                    node.classList.add("is-in");
                });
                counters.forEach(function (el) {
                    var t = el.getAttribute("data-count");
                    if (t) el.innerHTML = t + "<small>%</small>";
                });
                if (header) header.classList.remove("is-hidden");
                if (heroImg) heroImg.style.removeProperty("--parallax-y");
                if (timeline) timeline.style.removeProperty("--tl-progress");
            }
            update();
        };

        if (reduceQuery.addEventListener) {
            reduceQuery.addEventListener("change", onReduceChange);
        } else if (reduceQuery.addListener) {
            reduceQuery.addListener(onReduceChange);
        }
    }

    try {
        setup();
        window.__motionReady = true;
    } catch (error) {
        root.classList.remove("js");
    }
})();
