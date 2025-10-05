/**
 * Project: Talrn Recruitment Task Replication
 * Author: Sujeet P Singh (Karmatix)
 * Date: October 5, 2025
 * Description: A pixel-perfect replication of the Talrn website
 * built with React and Tailwind CSS. All components, styles, and logic are
 * contained within this single file as per the project requirements.
 * It includes responsive design and animations for the hero section and client logos.
 */

import React, { useState, useEffect, useRef } from 'react';

const developers = [
    { id: 1, name: 'Fawaz A', title: 'Senior Software Engineer', company: 'Share', imageUrl: 'https://placehold.co/300x400/EFEFEF/333?text=Fawaz' },
    { id: 2, name: 'Kumar J', title: 'Senior iOS Developer', company: 'McDonald\'s', imageUrl: 'https://placehold.co/300x400/EFEFEF/333?text=Kumar' },
    { id: 3, name: 'Thummar B', title: 'iOS Development', company: 'Capgemini', imageUrl: 'https://placehold.co/300x400/EFEFEF/333?text=Thummar' },
    { id: 4, name: 'Garg R', title: 'Senior iOS Developer', company: 'Worked on...', imageUrl: 'https://placehold.co/300x400/EFEFEF/333?text=Garg' },
    { id: 5, name: 'Priya S', title: 'Lead Mobile Engineer', company: 'TechCorp', imageUrl: 'https://placehold.co/300x400/EFEFEF/333?text=Priya' },
];

const clientsRow1 = [ 'Buyhive', 'Mogul', 'Bracketology', 'RXR', 'Remotesh', 'Biograph' ];
const clientsRow2 = [ 'YOVI', 'Skoller', 'Shiny Registry', 'SOCPOC', 'Kiwirite', 'Maro' ];
const newsLogos = [ 'NBC', 'FOX NEWS', 'CRN', 'USA TODAY' ];

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);

// component for adding custom CSS animations
const CustomStyles = () => (
    <style>{`
        @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-100%); }
        }
        .animate-scroll-left {
            animation: scroll-left 40s linear infinite;
        }
        @keyframes scroll-right {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(0); }
        }
        .animate-scroll-right {
            animation: scroll-right 40s linear infinite;
        }
    `}</style>
);


// --- UI COMPONENTS ---

const AnnouncementBar = () => {
    const [isVisible, setIsVisible] = useState(true);

    const handleClose = () => {
        setIsVisible(false);
    };

    if (!isVisible) {
        return null; // If not visible, render nothing
    }

    return (
        <div className="bg-indigo-600 text-sm text-center text-gray-300 py-2 px-4 relative">
            <span className="font-semibold text-gray-300 mr-2">NEW</span>
            <span>Get a Guaranteed Developer within 24 working hours. <a href="#" className="font-semibold text-gray-300 hover:underline">Hire candidates</a></span>
            <button onClick={handleClose} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-2xl">&times;</button>
        </div>
    );
};



const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50">
            <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-indigo-600">Talrn</h1>
                </div>
                
                <div className="hidden md:flex items-center gap-6">
                    <ul className="flex items-center gap-6 text-gray-600 font-medium">
                        <li><a href="#" className="hover:text-indigo-600">Why</a></li>
                        <li className="flex items-center gap-1"><a href="#" className="hover:text-indigo-600">Industries</a> <ChevronDownIcon /></li>
                        <li className="flex items-center gap-1"><a href="#" className="hover:text-indigo-600">Find iOS Dev</a> <ChevronDownIcon /></li>
                        <li><a href="#" className="hover:text-indigo-600">Apply as Vendor</a></li>
                    </ul>
                    <a href="#" className="bg-indigo-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-600 transition-colors">Hire iOS Dev</a>
                    <a href="#" className="font-medium text-gray-600 hover:text-indigo-600">Login</a>
                </div>

                <div className="md:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                    </button>
                </div>
            </nav>
            {isMenuOpen && (
                 <div className="md:hidden bg-white py-4 px-4">
                     <ul className="flex flex-col gap-4 text-gray-600 font-medium">
                         <li><a href="#" className="hover:text-indigo-600">Why</a></li>
                         <li><a href="#" className="hover:text-indigo-600">Industries</a></li>
                         <li><a href="#" className="hover:text-indigo-600">Find iOS Dev</a></li>
                         <li><a href="#" className="hover:text-indigo-600">Apply as Vendor</a></li>
                         <li><a href="#" className="bg-indigo-500 text-white font-semibold w-full block text-center px-4 py-2 rounded-lg hover:bg-indigo-600 transition-colors">Hire iOS Dev</a></li>
                         <li><a href="#" className="font-medium text-gray-600 hover:text-indigo-600 w-full block text-center">Login</a></li>
                     </ul>
                 </div>
            )}
        </header>
    );
};
const Hero = () => {
    const [devList, setDevList] = useState(developers);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const intervalRef = useRef(null);

    useEffect(() => {
  
        intervalRef.current = setInterval(() => {
            setIsAnimating(true);
        }, 3000);

        return () => clearInterval(intervalRef.current);
    }, []);

    useEffect(() => {
        if (!isAnimating) return;

        const timer = setTimeout(() => {
            const [first, ...rest] = devList;
            const newDevList = [...rest, first];
            setIsTransitioning(false); 
            setDevList(newDevList);
            setIsAnimating(false);
            setTimeout(() => {
                setIsTransitioning(true);
            }, 50);

        }, 700);

        return () => clearTimeout(timer);
    }, [isAnimating, devList]);

    return (
        <section className="container mx-auto px-4 py-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left">
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-4">Find & Hire iOS Developers with Ease</h2>
                    <p className="text-lg text-gray-600 mb-8">Bring the right talent to your team effortlessly with Talrn. Hire pre-vetted remote iOS developers with strong technical & communication skills within 48 hours.</p>
                    <form className="flex flex-col sm:flex-row gap-3 mb-4">
                        <input type="email" placeholder="Your work email" className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none" />
                        <button type="submit" className="bg-indigo-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-indigo-600 transition-colors">Hire iOS Dev</button>
                    </form>
                    <p className="text-sm text-gray-500">Looking for remote iOS dev jobs? <a href="#" className="text-indigo-600 font-semibold hover:underline">Apply here</a></p>
                </div>
                <div className="relative h-96 overflow-hidden">
                    {/* The container that slides left */}
                    <div className={`absolute inset-0 flex items-start gap-4 
                        ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}
                        ${isAnimating ? '-translate-x-[26%]' : 'translate-x-0'}`
                    }>
                        {devList.slice(0, 5).map((dev, index) => (
                            <div key={dev.id} 
                                 // The individual card that fades up and out ONLY if it's the first one
                                 className={`w-1/4 flex-shrink-0 
                                 ${isTransitioning ? 'transition-all duration-700 ease-in-out' : ''}
                                 ${isAnimating && index === 0 ? '-translate-y-full opacity-0 translate-x-[104%]' : 'translate-y-0 opacity-100'}`}
                            >
                                <div className="bg-white rounded-lg shadow-lg overflow-hidden h-80 flex flex-col">
                                    <img src={dev.imageUrl} alt={dev.name} className="w-full h-48 object-cover flex-shrink-0" />
                                    <div className="p-4 flex flex-col flex-grow">
                                        <h3 className="font-bold text-gray-800">{dev.name}</h3>
                                        <p className="text-sm text-gray-600">{dev.title}</p>
                                        <p className="text-xs text-indigo-500 mt-auto pt-2">Worked at {dev.company}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
             <div className="text-center mt-16">
                <p className="text-gray-600">Explore 411+ iOS developers from 71+ countries, delivering 2518+ projects.</p>
                <p className="text-gray-500 mt-2 text-sm">Discover 102+ industry expert in Ecommerce, Health and Fitness & more with, 326+ technology specialists in Swift, ObjectiveC & more</p>
            </div>
        </section>
    );
};



const TeamAugmentation = () => (
    <div className="container mx-auto px-4 py-12">
        <div className="bg-gray-800 text-white rounded-3xl p-8 lg:p-12 text-center lg:text-left lg:flex lg:justify-between lg:items-center">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6 lg:mb-0">Augment your team with<br />highly-skilled iOS Developers</h3>
            <a href="#" className="bg-white text-gray-800 font-semibold px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors flex-shrink-0">View Profiles</a>
        </div>
    </div>
);

const ScaleTeam = () => (
    <section className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Scale your team with Talrn's immediately available resources</h2>
                <p className="text-lg text-gray-600 mb-6">Find pre-vetted iOS developers that have previously worked in the same industry instantly.</p>
                <p className="font-semibold text-gray-700 mb-4">What is your industry?</p>
                <div className="flex flex-wrap gap-3">
                    {['Healthcare', 'Automotive', 'Banking', 'Capital Markets', 'Travel', 'Digital Commerce'].map(tag => (
                        <button key={tag} className="px-4 py-2 border border-gray-300 rounded-full text-gray-600 hover:border-indigo-500 hover:text-indigo-500 transition-colors">{tag}</button>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 16 }).map((_, i) => (
                    <img key={i} src={`https://placehold.co/150x150/EFEFEF/333?text=${i+1}`} alt={`Developer ${i+1}`} className="rounded-lg object-cover w-full h-full aspect-square" />
                ))}
            </div>
        </div>
    </section>
);
const ActionCard = ({ title, description }) => (
    <div className="group bg-indigo-500/80 p-6 rounded-2xl flex flex-col justify-between cursor-pointer transition-all duration-300 hover:bg-white">
        <div>
            <h3 className="font-bold text-lg text-white transition-colors duration-300 group-hover:text-gray-800">{title}</h3>
            <p className="text-indigo-200 mt-2 transition-colors duration-300 group-hover:text-gray-600">{description}</p>
        </div>
        <div className="self-end mt-4">
            <div className="w-8 h-8 rounded-full border border-indigo-300 flex items-center justify-center transition-all duration-300 group-hover:bg-indigo-500 group-hover:border-indigo-500">
                <span className="text-indigo-200 text-xl transition-colors duration-300 group-hover:text-white">+</span>
            </div>
        </div>
    </div>
);


const LargestNetwork = () => (
    <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
            <div className="bg-black text-white rounded-3xl p-8 lg:p-16 relative overflow-hidden">
                {/* Decorative background image */}
                <img 
                    src="https://placehold.co/800x600/000000/000000?text=." 
                    alt="iPhone background"
                    className="absolute -right-40 -top-20 w-1/2 opacity-20 transform rotate-12 pointer-events-none"
                    onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="relative z-10">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl lg:text-5xl font-extrabold mb-4">Talrn is the world's largest network of top iOS talent.</h2>
                        <p className="text-lg text-gray-400">Save 70% on staff costs, while driving innovation & growth. Guaranteed.</p>
                    </div>
                    {/* Change 2 & 3: Using the consistent ActionCard component with hover effects */}
                    <div className="grid md:grid-cols-3 gap-6 mt-12">
                        <ActionCard 
                            title="Featured works on Talrn"
                            description="Explore the best works delivered by developers"
                        />
                        <ActionCard 
                            title="See all profiles on Talrn"
                            description="Discover top developer profiles available on Talrn"
                        />
                        <ActionCard 
                            title="Apply as a developer"
                            description="Start your journey as a developer with Talrn"
                        />
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Clients = () => (
    <section className="py-16 lg:py-24 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800">We've helped <span className="text-indigo-600">250+</span> clients outsource their software development</h2>
            <p className="text-gray-500 mt-2">And just to name a few...</p>
        </div>
        <div className="mt-12 space-y-4">
            <div className="flex animate-scroll-left">
                {[...clientsRow1, ...clientsRow1].map((client, i) => (
                    <div key={i} className="flex-shrink-0 w-64 mx-2">
                        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
                            <h4 className="font-bold text-lg">{client}</h4>
                            <p className="text-sm text-gray-500 mt-1">12 month engagement</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex animate-scroll-right">
                {[...clientsRow2, ...clientsRow2].map((client, i) => (
                    <div key={i} className="flex-shrink-0 w-64 mx-2">
                         <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
                            <h4 className="font-bold text-lg">{client}</h4>
                            <p className="text-sm text-gray-500 mt-1">12 month engagement</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const PlanCard = ({ title, price, description, buttonText }) => (
    <div className="bg-indigo-500/80 p-8 rounded-2xl flex flex-col">
        <div className="flex-grow">
            <h3 className="font-bold text-lg text-white">{title}</h3>
            {price && <p className="text-4xl font-bold text-white mt-2">{price}<span className="text-lg font-medium text-indigo-200">/mo</span></p>}
            {description && <p className="text-indigo-200 mt-2">{description}</p>}
        </div>
        <button className="bg-white text-indigo-600 font-semibold w-full py-3 rounded-lg mt-6 hover:bg-gray-200 transition-colors">
            {buttonText}
        </button>
    </div>
);

const ManagedServices = () => (
    <section className="py-16 lg:py-24">
        {/* Container to manage width and provide white space */}
        <div className="container mx-auto px-4">
            {/* The main dark container with rounded corners and padding */}
            <div className="bg-gray-900 text-white rounded-3xl p-8 lg:p-16 relative overflow-hidden">
                {/* Decorative background image */}
                <img 
                    src="https://placehold.co/800x600/111827/111827?text=." 
                    alt="Team background"
                    className="absolute -right-40 top-0 h-full opacity-10 pointer-events-none"
                    onError={(e) => { e.target.style.display = 'none'; }}
                />
                 {/* Change: Removed the grid layout here to stack content vertically */}
                 <div className="relative z-10">
                    {/* Text section */}
                    <div className="max-w-2xl mb-12">
                        <h2 className="text-4xl lg:text-5xl font-extrabold mb-4">Experience Talrn's managed services.</h2>
                        <p className="text-lg text-gray-400">Full-scale resource augmentation with a dedicated success manager to manage your team's performance. Book a free call with our team.</p>
                    </div>
                    {/* Change: Plan cards are now in a new horizontal grid below the text */}
                    <div className="grid md:grid-cols-3 gap-6">
                       <PlanCard 
                            title="Premium Plan"
                            price="$160"
                            buttonText="Know More"
                        />
                         <PlanCard 
                            title="Standard Plan"
                            price="$0"
                            buttonText="Know More"
                        />
                         <PlanCard 
                            title="Customized Plan"
                            description="Get in touch with our team"
                            buttonText="Contact Us"
                        />
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const InTheNews = () => (
    <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Talrn in the news</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We are recognized as one of the leading platforms for on-demand talent.</p>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                {newsLogos.map(logo => (
                     <div key={logo} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-2xl font-bold text-gray-500 flex justify-center items-center h-12">
                         {logo}
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const StartJourney = () => (
    <section className="pb-16 lg:pb-24">
        <div className="container mx-auto px-4">
            <div className="bg-indigo-600 text-white rounded-3xl p-8 lg:p-16 text-center">
                <h2 className="text-4xl font-bold mb-6">Start your outsourcing journey today</h2>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-8 text-indigo-200">
                    <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>Independent</span>
                    <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>Secure</span>
                    <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>Transparent</span>
                </div>
                <a href="#" className="bg-white text-indigo-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors">View Profiles</a>
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="bg-black text-gray-300 py-12">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-5 gap-8">
            <div>
                 <h3 className="font-bold text-white mb-4">Information</h3>
                 <ul className="space-y-2 text-sm">
                     <li><a href="#" className="hover:text-white">About Us</a></li>
                     <li><a href="#" className="hover:text-white">Our Story</a></li>
                     <li><a href="#" className="hover:text-white">Press</a></li>
                     <li><a href="#" className="hover:text-white">Careers</a></li>
                     <li><a href="#" className="hover:text-white">Blog</a></li>
                     <li><a href="#" className="hover:text-white">Contact Us</a></li>
                 </ul>
            </div>
             <div>
                 <h3 className="font-bold text-white mb-4">Talrn</h3>
                 <ul className="space-y-2 text-sm">
                     <li><a href="#" className="hover:text-white">View iOS Profiles</a></li>
                     <li><a href="#" className="hover:text-white">Discover</a></li>
                 </ul>
            </div>
             <div>
                 <h3 className="font-bold text-white mb-4">Vendor</h3>
                 <ul className="space-y-2 text-sm">
                     <li><a href="#" className="hover:text-white">Apply As Vendor</a></li>
                     <li><a href="#" className="hover:text-white">Vendor Login</a></li>
                     <li><a href="#" className="hover:text-white">Get Verified</a></li>
                     <li><a href="#" className="hover:text-white">Remote Jobs</a></li>
                     <li><a href="#" className="hover:text-white">Resources</a></li>
                 </ul>
            </div>
             <div className="col-span-2 md:col-span-1">
                 <h3 className="font-bold text-white mb-4">Social</h3>
                 <div className="flex gap-4">
                    <a href="#" className="hover:text-white"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
                    <a href="#" className="hover:text-white"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.792 4.654-.562.152-1.158.219-1.77.088.63 1.952 2.426 3.331 4.549 3.37-1.716 1.34-3.832 2.069-6.061 1.745 1.797 1.157 3.941 1.824 6.225 1.824 7.343 0 11.453-6.095 11.237-11.774.836-.604 1.56-1.362 2.127-2.204z"/></svg></a>
                    <a href="#" className="hover:text-white"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.947s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/></svg></a>
                </div>
            </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2022 - 2025 <span className="font-bold">Talrn</span> - Labor Omnia Vincit - by <a href="#" className="text-blue-400 hover:underline">CG Advantage</a></p>
            <div className="flex gap-4 mt-4 md:mt-0">
                <a href="#" className="hover:text-white">Terms of Use</a>
                <a href="#" className="hover:text-white">Privacy Policy</a>
            </div>
        </div>
    </footer>
);

const FloatingButtons = () => (
    <div className="fixed bottom-4 right-4 flex flex-col gap-3 z-40">
        <button className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#3B82F6"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"></path></svg>
        </button>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-100">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
        </button>
    </div>
);

export default function App() {
    return (
        <div className="bg-white font-sans">
            <CustomStyles />
            <AnnouncementBar />
            <Header />
            <main>
                <Hero />
                <TeamAugmentation />
                <ScaleTeam />
                <LargestNetwork />
                <Clients />
                <ManagedServices />
                <InTheNews />
                <StartJourney />
            </main>
            <Footer />
            <FloatingButtons />
        </div>
    );
}
