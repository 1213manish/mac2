import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';
import clsx from "clsx";

import StudioLights from "./three/StudioLights.jsx";
import { features, featureSequence } from "../constants/index.js";
import MacbookModel from "./models/Macbook.jsx";
import useMacbookStore from "../store/index.js";

function ScrollableModel() {
    const parentGroupRef = useRef(null);
    const isMobileBreakpoint = useMediaQuery({ query: '(max-width: 1024px)' });
    const { setTexture } = useMacbookStore();

    // Pre-load all feature videos during component mount
    useEffect(() => {
        featureSequence.forEach((featureItem) => {
            const videoEl = document.createElement('video');

            Object.assign(videoEl, {
                src: featureItem.videoPath,
                muted: true,
                playsInline: true,
                preload: 'auto',
                crossOrigin: 'anonymous',
            });

            videoEl.load();
        });
    }, []);

    useGSAP(() => {
        // 3D MODEL ROTATION ANIMATION
        const rotationTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#f-canvas',
                start: 'top top',
                end: 'bottom  top',
                scrub: 1,
                pin: true,
            }
        });

        // SYNC THE FEATURE CONTENT
        const contentTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#f-canvas',
                start: 'top center',
                end: 'bottom  top',
                scrub: 1,
            }
        });

        // 3D SPIN
        if (parentGroupRef.current) {
            rotationTimeline.to(parentGroupRef.current.rotation, { y: Math.PI * 2, ease: 'power1.inOut' });
        }

        // Content & Texture Sync
        contentTimeline
            .call(() => setTexture('/videos/feature-1.mp4'))
            .to('.box1', { opacity: 1, y: 0, delay: 1 })

            .call(() => setTexture('/videos/feature-2.mp4'))
            .to('.box2', { opacity: 1, y: 0 })

            .call(() => setTexture('/videos/feature-3.mp4'))
            .to('.box3', { opacity: 1, y: 0 })

            .call(() => setTexture('/videos/feature-4.mp4'))
            .to('.box4', { opacity: 1, y: 0 })

            .call(() => setTexture('/videos/feature-5.mp4'))
            .to('.box5', { opacity: 1, y: 0 });
    }, []);

    return (
        <group ref={parentGroupRef}>
            <Suspense fallback={<Html><h1 className="text-white text-3xl uppercase">Loading...</h1></Html>}>
                <MacbookModel scale={isMobileBreakpoint ? 0.05 : 0.08} position={[0, -1, 0]} />
            </Suspense>
        </group>
    );
}

export default function KeyFeatures() {
    return (
        <section id="features">
            <h2>See it all in a new light.</h2>

            <Canvas id="f-canvas" camera={{}}>
                <StudioLights />
                <ambientLight intensity={0.5} />
                <ScrollableModel />
            </Canvas>

            <div className="absolute inset-0">
                {features.map((featureItem, idx) => (
                    <div key={featureItem.id} className={clsx('box', `box${idx + 1}`, featureItem.styles)}>
                        <img src={featureItem.icon} alt={featureItem.highlight} />
                        <p>
                            <span className="text-white">{featureItem.highlight}</span>
                            {featureItem.text}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
