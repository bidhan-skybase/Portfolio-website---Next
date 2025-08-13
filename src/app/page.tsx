'use client';
import React, {useRef, useEffect, useState} from 'react';
import CustomCursor from '../../components/custom_cursor';

type CarouselItem = {
    id: string;
    title: string;
    description: string;
    image: string;
    category: string;
};

const carouselItems: CarouselItem[] = [
    {id: '001', title: 'Project Alpha', description: 'Digital illustration and branding', image: "/projects/img1.png", category: 'LOGO'},
    {id: '002', title: 'Project Beta', description: 'Web design and development', image: "/projects/img2.png", category: 'GRAPHICS'},
    {id: '003', title: 'Project Gamma', description: 'Logo and identity design', image: "/projects/img3.png", category: 'LOGO'},
    {id: '004', title: 'Project Delta', description: 'Motion graphics and animation', image: "/projects/img4.png", category: 'GRAPHICS'},
    {id: '005', title: 'Project Epsilon', description: 'Photography and retouching', image: "/projects/img5.png", category: 'GRAPHICS'},
    {id: '006', title: 'Project Zeta', description: 'Print and editorial design', image: "/projects/img6.png", category: 'GRAPHICS'},
    {id: '007', title: 'Project Eta', description: 'UI/UX and app design', image: "/projects/img7.png", category: 'GRAPHICS'},
    {id: '008', title: 'Project Theta', description: 'Illustration and concept art', image: "/projects/img8.png", category: 'GRAPHICS'},
    {id: '009', title: 'Project Iota', description: 'Typography and lettering', image: "/projects/img9.png", category: 'LOGO'},
    {id: '010', title: 'Project Kappa', description: 'Brand strategy and consulting', image: "/projects/img10.png", category: 'LOGO'},
    {id: '011', title: 'Project Lambda', description: 'Digital art and NFTs', image: "/projects/img11.png", category: 'GRAPHICS'}
];

const tabs = [
    {name: 'ALL', count: carouselItems.length},
    {name: 'LOGO', count: carouselItems.filter(item => item.category === 'LOGO').length},
    {name: 'GRAPHICS', count: carouselItems.filter(item => item.category === 'GRAPHICS').length}
];
// Duplicate for infinite loop
const infiniteItems: CarouselItem[] = [...carouselItems, ...carouselItems, ...carouselItems];

export default function Home() {
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const pos = useRef<number>(0);
    const velocity = useRef<number>(0);
    const rafId = useRef<number>(0);
    const [activeTab, setActiveTab] = useState('ALL');
    const [visibleProject, setVisibleProject] = useState(carouselItems[0]); // currently shown
    const [nextProject, setNextProject] = useState(carouselItems[0]); // project we hover
    const [animate, setAnimate] = useState(false);
    const [tabAnimate, setTabAnimate] = useState(false);
    const [visibleTab, setVisibleTab] = useState(tabs[0]);
    const [nextTab, setNextTab] = useState(tabs[0]);

    // Helper function to check if item should be highlighted
    const isItemActive = (item: CarouselItem) => {
        if(item.category==="ALL"){
            return false;
        }if(item.category===activeTab){
            return true;
        }
    };

    const handleTabClick = (tabName: string) => {
        const clickedTab = tabs.find(tab => tab.name === tabName);
        if (!clickedTab || clickedTab.name === visibleTab.name) return;

        setActiveTab(tabName);
        setNextTab(clickedTab);
        setTabAnimate(true);
    };

    const handleProjectHover = (index: number) => {
        const actualIndex = index % carouselItems.length; // Get actual index in original array
        const hoveredProject = carouselItems[actualIndex];

        if (hoveredProject.id === visibleProject.id) return; // Compare with visibleProject, not nextProject

        setNextProject(hoveredProject);
        setAnimate(true);
    };

    useEffect(() => {
        if (animate) {
            const timeout = setTimeout(() => {
                setVisibleProject(nextProject); // update visible project after animation
                setAnimate(false);
            }, 400); // match CSS transition
            return () => clearTimeout(timeout);
        }
    }, [animate, nextProject]);

    useEffect(() => {
        if (tabAnimate) {
            const timeout = setTimeout(() => {
                setVisibleTab(nextTab); // update visible tab after animation
                setTabAnimate(false);
            }, 400); // match CSS transition
            return () => clearTimeout(timeout);
        }
    }, [tabAnimate, nextTab]);

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            velocity.current += e.deltaY * 0.2; // scroll sensitivity
        };

        const animate = () => {
            pos.current += velocity.current;
            velocity.current *= 0.92; // friction

            const itemWidth = 150; // px
            const totalWidth = itemWidth * carouselItems.length;

            // wrap for infinite loop
            if (pos.current > totalWidth) pos.current -= totalWidth;
            if (pos.current < 0) pos.current += totalWidth;

            if (scrollRef.current) {
                scrollRef.current.style.transform = `translateX(${-pos.current}px)`;
            }

            rafId.current = requestAnimationFrame(animate);
        };

        window.addEventListener('wheel', handleWheel, {passive: true});
        rafId.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('wheel', handleWheel);
            cancelAnimationFrame(rafId.current);
        };
    }, []);

    return (
        <div className="h-screen overflow-hidden flex flex-col">
            {/* Hero Section */}
            <section className="bg-white-bg flex-1 py-3 px-3 flex flex-col justify-between">
                <div className="flex flex-row justify-between">
                    <div className="bg-primary text-secondary-text text-base">📍 POKHARA, NEPAL</div>
                    <div className="bg-primary text-secondary-text text-base pr-4 cursor-pointer hover:opacity-80 transition-opacity duration-200" onClick={() => {
                        const link = document.createElement('a');
                        link.href = '/resume.pdf';
                        link.download = 'Bidhan_Resume.pdf';
                        link.click();
                    }}>📃 RESUME</div>
                </div>

                <div className="flex-row items-end flex gap-12 justify-center mt-20">
                    <h4 className="text-base text-secondary-text">2002</h4>
                    <h1 className="text-primary-text Anton text-[280px] leading-none">BIDHAN</h1>
                    <h4 className="text-base text-secondary-text">2025</h4>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <h4 className={`text-[14px] text-secondary-text Anton slot-text ${animate ? "animate" : ""}`}>
                        <span>({visibleProject.id.toUpperCase()})</span>
                        <span>({nextProject.id.toUpperCase()})</span>
                    </h4>
                    <h4 className={`slot-text text-[18px] text-primary-text ${animate ? "animate" : ""}`}>
                        <span>{visibleProject.title.toUpperCase()}</span>
                        <span>{nextProject.title.toUpperCase()}</span>
                    </h4>
                </div>
            </section>
            {/* Infinite Scroll Carousel */}
            <section className="h-[300px] flex flex-col ">
                <div className="flex-1 overflow-hidden mx-2 mt-4 relative">
                    <div
                        ref={scrollRef}
                        className="flex gap-4 items-start h-full will-change-transform"
                    >
                        {infiniteItems.map((item, index) => (
                            <div
                                key={`${item.id}-${index}`}
                                className={`flex-shrink-0 w-[150px] text-center transition duration-200 ${
                                    isItemActive(item) ? 'grayscale-0' : 'grayscale hover:grayscale-0'
                                }`}
                                onMouseEnter={() => handleProjectHover(index)}
                            >
                                <img src={item.image} alt={item.title} className="w-full"/>
                                <div className="mt-2 text-[12px]">({item.id})</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-row items-end justify-between px-4">
                    <nav className="flex h-[50px] items-center justify-start">
                        {tabs.map((tab) => (
                            <button
                                key={tab.name}
                                onClick={() => handleTabClick(tab.name)}
                                className={`relative text-lg font-bold tracking-wider transition-colors duration-200 ${
                                    activeTab === tab.name
                                        ? 'white-bg'
                                        : 'text-secondary-text'
                                }`}
                            >
                                <span className={`slot-text text-[12px] leading-none ml-4 ${tabAnimate && activeTab === tab.name ? "animate" : ""}`}>
                                    <span>{tab.name}</span>
                                    <span>{tab.name}</span>
                                </span>
                                <span className={`slot-text text-[10px] align-super leading-none ml-[8px] ${tabAnimate && activeTab === tab.name ? "animate" : ""}`}>
                                    <span>({visibleTab.name === tab.name ? visibleTab.count : tab.count})</span>
                                    <span>({nextTab.name === tab.name ? nextTab.count : tab.count})</span>
                                </span>
                                {activeTab === tab.name && (
                                    <div className="absolute -bottom-0 left-4 right-0 h-0.5 bg-white-bg"></div>
                                )}
                            </button>
                        ))}
                    </nav>
                    <div className="pb-2 flex flex-row justify-center items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity duration-200" onClick={() => window.open('mailto:bidhanmarasine88@gmail.com', '_self')}>
                        <div className="w-3 h-3 rounded-full mb-1" style={{backgroundColor: "#FC6A6A"}}></div>
                        bidhanmarasine88@gmail.com
                    </div>
                </div>
            </section>
        </div>
    );
}
