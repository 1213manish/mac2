import gsap from 'gsap';
import { ScrollTrigger } from "gsap/all";

import NavigationBar from "./components/NavigationBar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import InteractiveProductViewer from "./components/InteractiveProductViewer.jsx";
import ProductShowcase from "./components/ProductShowcase.jsx";
import PerformanceMetrics from "./components/PerformanceMetrics.jsx";
import KeyFeatures from "./components/KeyFeatures.jsx";
import VisualHighlights from "./components/VisualHighlights.jsx";
import PageFooter from "./components/PageFooter.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
    return (
        <main>
            <NavigationBar />
            <HeroSection />
            <InteractiveProductViewer />
            <ProductShowcase />
            <PerformanceMetrics />
            <KeyFeatures />
            <VisualHighlights />
            <PageFooter />
        </main>
    );
}
