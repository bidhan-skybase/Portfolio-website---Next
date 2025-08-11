'use client';
import React, {useState} from 'react';
import CustomCursor from '../../components/custom_cursor';

const carouselItems = [
    {id: '001', title: 'Project Alpha', description: 'Digital illustration and branding', image: "/projects/img1.png"},
    {id: '002', title: 'Project Beta', description: 'Web design and development', image: "/projects/img2.png"},
    {id: '003', title: 'Project Gamma', description: 'Logo and identity design', image: "/projects/img3.png"},
    {id: '004', title: 'Project Delta', description: 'Motion graphics and animation', image: "/projects/img4.png"},
    {id: '005', title: 'Project Epsilon', description: 'Photography and retouching', image: "/projects/img5.png"},
    {id: '006', title: 'Project Zeta', description: 'Print and editorial design', image: "/projects/img6.png"},
    {id: '007', title: 'Project Eta', description: 'UI/UX and app design', image: "/projects/img7.png"},
    {id: '008', title: 'Project Theta', description: 'Illustration and concept art', image: "/projects/img8.png"},
    {id: '009', title: 'Project Iota', description: 'Typography and lettering', image: "/projects/img9.png"},
    {id: '010', title: 'Project Kappa', description: 'Brand strategy and consulting', image: "/projects/img10.png"},
    {id: '011', title: 'Project Lambda', description: 'Digital art and NFTs', image: "/projects/img11.png"}
];

const tabs = [
    {name: 'ALL', count: 24},
    {name: 'LOGO', count: 9},
    {name: 'GRAPHICS', count: 12}
];

export default function Home() {
    const [activeTab, setActiveTab] = useState('ALL');

    return (

        <div className="h-screen overflow-hidden flex flex-col">
            {/* Main Hero Section - Adjusted height */}
            <section className="bg-white-bg flex-1 py-3 px-3 flex flex-col justify-between">
                {/* Header */}
                <div className="flex flex-row justify-between">
                    <div className="bg-primary text-secondary-text text-base">
                        📍 POKHARA, NEPAL
                    </div>
                    <div className="bg-primary text-secondary-text text-base pr-4">
                        📃 RESUME
                    </div>
                </div>

                {/* Main Title - Centered and responsive */}
                <div className="flex-row items-end flex gap-12 justify-center mt-20">
                    <h4 className="text-base text-secondary-text">2002</h4>
                    <h1 className="text-primary-text Anton text-[280px] leading-none">BIDHAN</h1>
                    <h4 className="text-base text-secondary-text">2025</h4>
                </div>

                {/* Bottom Text */}
                <div className="flex flex-col items-center gap-2">
                    <h4 className="text-[14px] text-secondary-text Anton">
                        (001)
                    </h4>
                    <h4 className="text-[18px] text-primary-text">
                        THE ANIMAL WHICH EDGE PROBABLY SAW
                    </h4>
                </div>
            </section>

            <section className="h-[300px] flex flex-col">

                <div className="flex-1 overflow-x-auto mx-2 mt-4 scrollbar-hide" style={{
                    scrollbarWidth: "none", // Firefox
                    msOverflowStyle: "none" // IE 10+
                }}>
                    <div className="flex transition-transform duration-300 ease-in-out gap-4 h-full">
                        {carouselItems.map((item, index) => (
                            <div
                                key={item.id}
                                className="flex-shrink-0 relative group cursor-pointer w-32"
                                style={{width: `${100 / carouselItems.length}%`}}
                            >
                                {/* Item Content */}
                                <div className="flex-1 flex items-center justify-center">
                                    <div
                                        className="text-center w-full h-full grayscale hover:grayscale-0 transition duration-200">
                                        <img
                                            src={item.image}
                                            alt=""
                                        />
                                    </div>
                                </div>

                                <div className="mt-2 text-[12px]">
                                    ({item.id})
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Navigation - Fixed height */}
                <div className="flex flex-row items-end justify-between px-4">
                    <nav className="flex h-[50px] items-center justify-start">
                        {tabs.map((tab) => (
                            <button
                                key={tab.name}
                                onClick={() => setActiveTab(tab.name)}
                                className={`relative text-lg font-bold tracking-wider transition-colors duration-200 ${
                                    activeTab === tab.name
                                        ? 'white-bg'
                                        : 'text-secondary-text'
                                }`}
                            >
                                <span className="text-[12px] leading-none ml-4">{tab.name}</span>
                                <span className="text-[10px] align-super leading-none ml-[8px]">({tab.count})</span>
                                {activeTab === tab.name && (
                                    <div className="absolute -bottom-0 left-4 right-0 h-0.5 bg-white-bg"></div>
                                )}
                            </button>
                        ))}
                    </nav>
                    <div className="pb-2 flex flex-row justify-center items-center gap-2">
                        <div className="w-3 h-3 rounded-full mb-1" style={{backgroundColor: "#FC6A6A"}}></div>
                        bidhanmarasine88@gmail.com
                    </div>
                </div>

            </section>
        </div>
    );
}

