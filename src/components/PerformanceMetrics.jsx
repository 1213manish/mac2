import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useMediaQuery } from "react-responsive";
import { performanceImages, performanceImgPositions } from "../constants/index.js";

export default function PerformanceMetrics() {
    const isMobileBreakpoint = useMediaQuery({ query: "(max-width: 1024px)" });
    const performanceSectionRef = useRef(null);

    useGSAP(
        () => {
            const sectionElement = performanceSectionRef.current;
            if (!sectionElement) return;

            // Text Animation
            gsap.fromTo(
                ".content p",
                { opacity: 0, y: 10 },
                {
                    opacity: 1,
                    y: 0,
                    ease: "power1.out",
                    scrollTrigger: {
                        trigger: ".content p",
                        start: "top bottom",
                        end: "top center",
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                }
            );

            if (isMobileBreakpoint) return;

            // Image Positioning Timeline
            const imgTimeline = gsap.timeline({
                defaults: { duration: 2, ease: "power1.inOut", overwrite: "auto" },
                scrollTrigger: {
                    trigger: sectionElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });

            // Position Each Performance Image
            performanceImgPositions.forEach((imageItem) => {
                if (imageItem.id === "p5") return;

                const cssSelector = `.${imageItem.id}`;
                const animationVars = {};

                if (typeof imageItem.left === "number") animationVars.left = `${imageItem.left}%`;
                if (typeof imageItem.right === "number") animationVars.right = `${imageItem.right}%`;
                if (typeof imageItem.bottom === "number") animationVars.bottom = `${imageItem.bottom}%`;

                if (imageItem.transform) animationVars.transform = imageItem.transform;

                imgTimeline.to(cssSelector, animationVars, 0);
            });
        },
        { scope: performanceSectionRef, dependencies: [isMobileBreakpoint] }
    );

    return (
        <section id="performance" ref={performanceSectionRef}>
            <h2>Next-level graphics performance. Game on.</h2>

             <div className="wrapper">
                {performanceImages.map((imageItem, idx) => (
                    <img
                        key={idx}
                        src={imageItem.src}
                        className={imageItem.id}
                        alt={imageItem.alt || `Performance Image #${idx + 1}`}
                    />
                ))}
             </div>

            <div className="content">
                <p>
                    Run graphics-intensive workflows with a responsiveness that keeps up
                    with your imagination. The M4 family of chips features a GPU with a
                    second-generation hardware-accelerated ray tracing engine that renders
                    images faster, so{" "}
                    <span className="text-white">
            gaming feels more immersive and realistic than ever.
          </span>{" "}
                    And Dynamic Caching optimizes fast on-chip memory to dramatically
                    increase average GPU utilization — driving a huge performance boost
                    for the most demanding pro apps and games.
                </p>
            </div>
        </section>
    );
}
