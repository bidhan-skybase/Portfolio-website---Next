'use client';
import React, { useRef, useEffect, useState } from 'react';
import CustomCursor from '../../components/custom_cursor';

type CarouselItem = {
    id: string;
    title: string;
    description: string;
    image: string;
    category: string;
};

const carouselItems: CarouselItem[] = [
    { id: '001', title: 'Project Alpha', description: 'Digital illustration and branding', image: '/projects/img1.png', category: 'LOGO' },
    { id: '002', title: 'Project Beta', description: 'Web design and development', image: '/projects/img2.png', category: 'GRAPHICS' },
    { id: '003', title: 'Project Gamma', description: 'Logo and identity design', image: '/projects/img3.png', category: 'LOGO' },
    { id: '004', title: 'Project Delta', description: 'Motion graphics and animation', image: '/projects/img4.png', category: 'GRAPHICS' },
    { id: '005', title: 'Project Epsilon', description: 'Photography and retouching', image: '/projects/img5.png', category: 'GRAPHICS' },
    { id: '006', title: 'Project Zeta', description: 'Print and editorial design', image: '/projects/img6.png', category: 'GRAPHICS' },
    { id: '007', title: 'Project Eta', description: 'UI/UX and app design', image: '/projects/img7.png', category: 'GRAPHICS' },
    { id: '008', title: 'Project Theta', description: 'Illustration and concept art', image: '/projects/img8.png', category: 'GRAPHICS' },
    { id: '009', title: 'Project Iota', description: 'Typography and lettering', image: '/projects/img9.png', category: 'LOGO' },
    { id: '010', title: 'Project Kappa', description: 'Brand strategy and consulting', image: '/projects/img10.png', category: 'LOGO' },
    { id: '011', title: 'Project Lambda', description: 'Digital art and NFTs', image: '/projects/img11.png', category: 'GRAPHICS' },
];

const tabs = [
    { name: 'ALL', count: carouselItems.length },
    { name: 'LOGO', count: carouselItems.filter((item) => item.category === 'LOGO').length },
    { name: 'GRAPHICS', count: carouselItems.filter((item) => item.category === 'GRAPHICS').length },
];

const infiniteItems: CarouselItem[] = [...carouselItems, ...carouselItems, ...carouselItems];

export default function Home() {
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const pos = useRef<number>(0);
    const velocity = useRef<number>(0);
    const rafId = useRef<number>(0);
    const [activeTab, setActiveTab] = useState('ALL');
    const [currentProject, setCurrentProject] = useState(carouselItems[0]);
    const [animate, setAnimate] = useState(false);
    const [itemWidth, setItemWidth] = useState(150); // Dynamic item width

    // Calculate item width based on viewport
    useEffect(() => {
        const updateItemWidth = () => {
            const width = window.innerWidth;
            if (width < 640) {
                setItemWidth(Math.min(width * 0.3, 120)); // Smaller items on mobile
            } else if (width < 1024) {
                setItemWidth(140); // Tablet
            } else {
                setItemWidth(150); // Desktop
            }
        };

        updateItemWidth();
        window.addEventListener('resize', updateItemWidth);
        return () => window.removeEventListener('resize', updateItemWidth);
    }, []);

    const isItemActive = (item: CarouselItem) => {
        if(item.category==="ALL"){
            return false;
        }if(item.category===activeTab){
            return true;
        }
    };

    const handleProjectHover = (index: number) => {
        const actualIndex = index % carouselItems.length;
        const hoveredProject = carouselItems[actualIndex];
        if (hoveredProject.id === currentProject.id) return;
        setCurrentProject(hoveredProject);
        setAnimate(true);
    };

    useEffect(() => {
        if (animate) {
            const timeout = setTimeout(() => setAnimate(false), 400);
            return () => clearTimeout(timeout);
        }
    }, [animate]);

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            velocity.current += e.deltaY * (window.innerWidth < 640 ? 0.1 : 0.2); // Adjust sensitivity for mobile
        };

        const handleTouchStart = (e: TouchEvent) => {
            const touch = e.touches[0];
            pos.current = touch.clientX;
        };

        const handleTouchMove = (e: TouchEvent) => {
            const touch = e.touches[0];
            const delta = pos.current - touch.clientX;
            velocity.current += delta * 0.5; // Adjust swipe sensitivity
            pos.current = touch.clientX;
        };

        const animate = () => {
            pos.current += velocity.current;
            velocity.current *= 0.92;

            const totalWidth = itemWidth * carouselItems.length;
            if (pos.current > totalWidth) pos.current -= totalWidth;
            if (pos.current < 0) pos.current += totalWidth;

            if (scrollRef.current) {
                scrollRef.current.style.transform = `translateX(${-pos.current}px)`;
            }

            rafId.current = requestAnimationFrame(animate);
        };

        window.addEventListener('wheel', handleWheel, { passive: true });
        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchmove', handleTouchMove, { passive: true });
        rafId.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchmove', handleTouchMove);
            cancelAnimationFrame(rafId.current);
        };
    }, [itemWidth]);

    return (
        <div className="min-h-screen overflow-hidden flex flex-col">
            {/* Hero Section */}
            <section className="bg-white-bg flex-1 py-3 px-3 sm:px-6 flex flex-col justify-between">
                <div className="flex flex-row justify-between items-center">
                    <div className="bg-primary text-secondary-text text-sm sm:text-base">📍 POKHARA, NEPAL</div>
                    <div
                        className="bg-primary text-secondary-text text-sm sm:text-base pr-4 cursor-pointer hover:opacity-80 transition-opacity duration-200"
                        onClick={() => {
                            const link = document.createElement('a');
                            link.href = '/resume.pdf';
                            link.download = 'Bidhan_Resume.pdf';
                            link.click();
                        }}
                    >
                        📃 RESUME
                    </div>
                </div>

                <div className="flex flex-row items-end justify-center gap-4 sm:gap-12 mt-10 sm:mt-20">
                    <h4 className="text-sm sm:text-base text-secondary-text">2002</h4>
                    <h1 className="text-primary-text Anton text-[clamp(100px,25vw,280px)] leading-none">BIDHAN</h1>
                    <h4 className="text-sm sm:text-base text-secondary-text">2025</h4>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <h4 className={`text-[clamp(10px,2vw,10px)] text-secondary-text Anton slot-text ${animate ? 'animate' : ''}`}>
                        <span>{`(${currentProject.id.toUpperCase()})`}</span>
                    </h4>
                    <h4 className={`slot-text text-[clamp(16px,3vw,18px)] text-primary-text ${animate ? 'animate' : ''} text-center`}>
                        <span>{currentProject.description.toUpperCase()}</span>
                    </h4>
                </div>
            </section>
            {/* Infinite Scroll Carousel */}
            <section className="h-[clamp(300px,30vh,300px)] flex flex-col">
                <div className="flex-1 overflow-hidden mx-2 mt-4 relative">
                    <div ref={scrollRef} className="flex gap-4 items-start h-full will-change-transform">
                        {infiniteItems.map((item, index) => (
                            <div
                                key={`${item.id}-${index}`}
                                className={`flex-shrink-0 w-[clamp(100px,30vw,${itemWidth}px)] text-center transition duration-200 ${
                                    isItemActive(item) ? 'grayscale-0' : 'grayscale hover:grayscale-0'
                                }`}
                                onMouseEnter={() => handleProjectHover(index)}
                            >
                                <img src={item.image} alt={item.title} className="w-full" />
                                <div className="mt-2 text-[clamp(10px,2vw,12px)]">{`(${item.id})`}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between px-4 pb-2">
                    <nav className="flex flex-wrap gap-4 sm:gap-0 sm:h-[50px] items-center justify-start">
                        {tabs.map((tab) => (
                            <button
                                key={tab.name}
                                onClick={() => setActiveTab(tab.name)}
                                className={`relative text-[clamp(12px,2vw,16px)] font-bold tracking-wider transition-colors duration-200 ${
                                    activeTab === tab.name ? 'white-bg' : 'text-secondary-text'
                                }`}
                            >
                                <span className={`text-[clamp(10px,2vw,12px)] leading-none ml-4`}>{tab.name}</span>
                                <span className={`text-[clamp(8px,1.5vw,10px)] align-super leading-none ml-[8px]`}>({tab.count})</span>
                                {activeTab === tab.name && (
                                    <div className="absolute -bottom-0 left-4 right-0 h-0.5 bg-white-bg"></div>
                                )}
                            </button>
                        ))}
                    </nav>
                    <div
                        className="mt-2 sm:mt-0 flex flex-row justify-center items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity duration-200"
                        onClick={() => window.open('mailto:bidhanmarasine88@gmail.com', '_self')}
                    >
                        <div className="w-3 h-3 rounded-full mb-1" style={{ backgroundColor: '#FC6A6A' }}></div>
                        <span className="text-[clamp(12px,2vw,14px)]">bidhanmarasine88@gmail.com</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
