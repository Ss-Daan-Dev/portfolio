"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Brain,
	Code,
	Bot,
	Mic,
	Image,
	MessageSquare,
	Terminal,
	Database,
	Globe,
	Sun,
	Moon,
	X,
	Linkedin,
	ChevronLeft,
	ChevronRight,
	Mail,
	Github,
} from "lucide-react";
import NextImage from "next/image";

interface Project {
	title: string;
	description: string;
	longDescription: string;
	tags: string[];
	images: string[];
	technologies: string[];
	metrics: string[];
	links?: { title: string; url: string }[];
}

export default function Home() {
	const [isDark, setIsDark] = useState(true);
	const [selectedProject, setSelectedProject] = useState<Project | null>(
		null
	);
	const [currentImageIndex, setCurrentImageIndex] = useState(0);

	const skills = [
		{
			name: "React Native",
			icon: <Code className="w-6 h-6" />,
			category: "Mobile",
		},
		{
			name: "Flutter",
			icon: <Code className="w-6 h-6" />,
			category: "Mobile",
		},
		{
			name: "Monorepo Architectures",
			icon: <Database className="w-6 h-6" />,
			category: "Architecture",
		},
		{
			name: "Redux / Redux Toolkit / Redux Saga",
			icon: <Terminal className="w-6 h-6" />,
			category: "State",
		},
		{
			name: "Context API",
			icon: <Code className="w-6 h-6" />,
			category: "State",
		},
		{
			name: "GraphQL / Apollo",
			icon: <Globe className="w-6 h-6" />,
			category: "API",
		},
		{
			name: "RESTful APIs",
			icon: <Globe className="w-6 h-6" />,
			category: "API",
		},
		{
			name: "Firebase (Auth, Firestore, Functions)",
			icon: <Database className="w-6 h-6" />,
			category: "Backend",
		},
		{
			name: "Fastlane / CI-CD / CodePush",
			icon: <Terminal className="w-6 h-6" />,
			category: "DevOps",
		},
		{
			name: "Data visualization & charts",
			icon: <Image className="w-6 h-6" />,
			category: "UI",
		},
		{
			name: "LangChain / LlamaIndex",
			icon: <Bot className="w-6 h-6" />,
			category: "AI",
		},
		{
			name: "GPT / Gemini / Claude / Llama",
			icon: <Brain className="w-6 h-6" />,
			category: "AI",
		},
		{
			name: "Google Maps SDK (iOS & Android)",
			icon: <Globe className="w-6 h-6" />,
			category: "Integration",
		},
		{
			name: "Git (GitHub / GitLab / Bitbucket)",
			icon: <Github className="w-6 h-6" />,
			category: "Tools",
		},
	];

	const projects = [
		{
			title: "E-commerce Mobile App",
			description:
				"Feature-rich e-commerce mobile app built with Flutter handling product listings, user authentication, shopping cart, and secure payment processing.",
			longDescription:
				"The e-commerce app built with Flutter experienced a significant increase in user engagement and positive reviews. The single codebase approach reduced development time and maintenance efforts. Flutter's performance optimization contributed to a smooth user experience. The primary goal was to develop a feature-rich e-commerce mobile app that could handle product listings, user authentication, a shopping cart system, and secure payment processing. The decision to adopt Flutter proved beneficial in achieving the client's objectives, providing a cost-effective and efficient solution for cross-platform development in the e-commerce domain.",
			tags: ["Flutter", "E-commerce", "Mobile UI Design"],
			images: ["/mobile/Basket/Ecommerce.jpg"],
			technologies: ["Flutter", "Dart", "Payment Gateway", "Firebase"],
			metrics: [
				"Increased user engagement",
				"Positive reviews",
				"Smooth performance",
			],
			links: [
				{
					title: "View on Play Store",
					url: "https://play.google.com/store/apps/details?id=com.basket_user",
				},
			],
		},
		{
			title: "Emergency Service System CRM & Mobile Application",
			description:
				"Advanced CRM system for Emergency Response Centre with mobile apps for citizens and police officials, enabling real-time response.",
			longDescription:
				"Digital Revolution in Sindh Police - an advanced CRM system for Emergency Response Centre and Mobile Apps for Citizens & Police Officials. We were responsible for Android Development, iOS Development, Web Dashboard, and Back-end development. Our main objective was to provide a competent and efficient system where citizens can easily contact Karachi Police Emergency Service, submit general complaints and Police can provide instant response on real time basis. Through this digital transformation, Police Officers and concerned departments can take suitable action to help. It works as an online platform between the citizens of Karachi and City Police Department.",
			tags: ["ASP.NET MVC", "CRM", "Firebase", "Mobile App"],
			images: ["/mobile/Emergency Service/emergency.jpg"],
			technologies: [
				"ASP.NET MVC",
				"Android",
				"iOS",
				"Firebase",
				"RESTful API",
				"Google Maps API",
				"SQL",
			],
			metrics: [
				"Real-time emergency response",
				"Android & iOS support",
				"Instant citizen contact",
			],
			links: [
				{
					title: "View on Play Store",
					url: "https://play.google.com/store/apps/details?id=com.smartronix.spprod",
				},
			],
		},
		{
			title: "Events Based Mobile App For Android and iOS",
			description:
				"Cross-platform event management app allowing organizers to add events and users to search and purchase tickets.",
			longDescription:
				"In this project, we created a mobile app for both Android and iOS. Event organizers have the ability to add their events along with details, and users can easily search for these events and purchase tickets. The app features a seamless user experience with secure payment processing, real-time event updates, and ticket management. Built with native technologies for optimal performance on each platform.",
			tags: ["Kotlin", "Swift", "MERN Stack", "Mobile App"],
			images: ["/mobile/Event/Events.jpg"],
			technologies: [
				"Kotlin",
				"Swift",
				"Node.js",
				"React",
				"MongoDB",
				"Twilio SMS API",
				"AWS",
				"Stripe Payment",
			],
			metrics: [
				"Cross-platform support",
				"Ticket management",
				"SMS notifications",
			],
			links: [
				{
					title: "View on Play Store",
					url: "https://play.google.com/store/apps/details?id=com.fomoclient",
				},
			],
		},
		{
			title: "Zokapi Food Delivery App",
			description:
				"Food delivery app featuring diverse culinary options, seamless ordering, swift home delivery, and user-friendly experience.",
			longDescription:
				"Welcome to our Food Delivery App, designed to bring culinary delights to your doorstep with unparalleled convenience. The app offers diverse culinary options from various restaurants, a seamless ordering experience with intuitive navigation, swift home delivery tracking, and extensive dining options to explore. Our app is designed for ease of use, ensuring a seamless and enjoyable experience for both new and returning users. Users can navigate effortlessly, track orders in real-time, and discover new dining experiences. The app combines mobile-first design with robust backend infrastructure to handle orders, deliveries, and payments efficiently.",
			tags: ["React Native", "Flutter", "Mobile App Development"],
			images: ["/mobile/Food Deliver/Food deliver.jpg"],
			technologies: [
				"Kotlin",
				"Swift",
				"React Native",
				"Flutter",
				"Node.js",
				"Laravel",
				"UI/UX Prototyping",
			],
			metrics: [
				"Seamless ordering",
				"Real-time delivery tracking",
				"Multi-restaurant support",
			],
			links: [
				{
					title: "View on APK Pure",
					url: "https://apkpure.com/zokapi-food/com.app.zokapi",
				},
			],
		},
		{
			title: "SalveoWell Mobile App Development",
			description:
				"Health and wellness mobile app built with Flutter and Laravel backend, featuring product search, order management, and secure authentication.",
			longDescription:
				"The SalveoWell.com mobile app project aimed to revolutionize user experience in the health and wellness domain. Leveraging the power of Flutter for seamless cross-platform compatibility and Laravel to construct a robust backend API system, this project focused on delivering an intuitive, secure, and responsive mobile application. Key features include Flutter development for cross-platform consistency, backend API development with Laravel, data security with encryption and token-based authentication, optimization for scalability with load balancing and caching, advanced product search capabilities, and seamless order management. The database structure was optimized and managed using MySQL for efficient data storage and retrieval.",
			tags: ["Flutter", "Laravel", "Health & Wellness", "API"],
			images: ["/mobile/salveowell/Salveo.jpg"],
			technologies: [
				"Flutter",
				"Dart",
				"Laravel",
				"PHP",
				"MySQL",
				"Firebase",
				"API Integration",
			],
			metrics: [
				"Cross-platform consistency",
				"Optimized performance",
				"Scalable architecture",
			],
			links: [
				{
					title: "View on Play Store",
					url: "https://play.google.com/store/apps/details?id=com.salveowell",
				},
			],
		},
	];

	const toggleTheme = () => setIsDark(!isDark);

	const nextImage = (e?: React.MouseEvent) => {
		e?.stopPropagation();
		if (selectedProject) {
			setCurrentImageIndex((prev) =>
				prev === selectedProject.images.length - 1 ? 0 : prev + 1
			);
		}
	};

	const prevImage = (e?: React.MouseEvent) => {
		e?.stopPropagation();
		if (selectedProject) {
			setCurrentImageIndex((prev) =>
				prev === 0 ? selectedProject.images.length - 1 : prev - 1
			);
		}
	};

	const openProject = (project: Project) => {
		setSelectedProject(project);
		setCurrentImageIndex(0);
	};

	return (
		<div
			className={`min-h-screen transition-colors duration-300 ${
				isDark
					? "bg-gradient-to-b from-gray-900 to-gray-800 text-white"
					: "bg-gradient-to-b from-gray-50 to-white text-gray-900"
			}`}
		>
			{/* Theme Toggle */}
			<button
				onClick={toggleTheme}
				className={`fixed top-4 right-4 p-2 rounded-full ${
					isDark
						? "bg-gray-700 hover:bg-gray-600"
						: "bg-gray-200 hover:bg-gray-300"
				} transition-colors`}
			>
				{isDark ? (
					<Sun className="w-6 h-6" />
				) : (
					<Moon className="w-6 h-6" />
				)}
			</button>

			{/* Hero Section with Avatar */}
			<header className="container mx-auto px-6 py-16 md:py-32">
				<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
					<motion.div
						initial={{ scale: 0 }}
						animate={{ scale: 1 }}
						transition={{ type: "spring", duration: 0.5 }}
						className="mb-8 md:mb-0"
					>
						<NextImage
							src="/image/user_5.jpg"
							alt="Profile"
							width={400}
							height={400}
							className="rounded-2xl mx-auto border-4 border-blue-500 shadow-2xl"
							priority
						/>
					</motion.div>

					<div className="text-left">
						<motion.h1
							initial={{ y: 20, opacity: 0 }}
							animate={{
								y: [0, -10, 0],
								opacity: 1,
							}}
							transition={{
								duration: 2,
								repeat: Infinity,
								ease: "easeInOut",
							}}
							className="text-4xl md:text-6xl font-bold mb-4"
						>
							Daan Steven
						</motion.h1>
						<motion.h2
							initial={{ y: 10, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ duration: 0.5 }}
							className={`text-xl md:text-2xl font-medium mb-6 ${
								isDark ? "text-gray-300" : "text-gray-600"
							}`}
						>
							Senior Mobile App Developer — Cross-platform (React
							Native, Flutter)
						</motion.h2>
						<motion.p
							initial={{ y: 20, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ duration: 0.6, delay: 0.1 }}
							className={`text-base md:text-lg ${
								isDark ? "text-gray-300" : "text-gray-600"
							} mb-6 leading-relaxed`}
						>
							I provide complete Mobile App Development solutions
							from concept to deployment using modern technologies
							like React Native and Flutter. I build
							high-performance cross-platform apps for iOS and
							Android that are scalable, secure, and optimized for
							real users. I focus on solving business problems
							with clean architecture, reusable components, and
							efficient development cycles.
						</motion.p>
					</div>
				</div>
			</header>

			{/* Skills Section */}
			<section
				className={`container mx-auto px-6 py-16 ${
					isDark ? "bg-gray-800/50" : "bg-gray-50"
				}`}
			>
				<h2 className="text-3xl font-bold mb-12">
					Technical Expertise
				</h2>
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
					{skills.map((skill, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, delay: index * 0.1 }}
							className={`p-6 rounded-lg backdrop-blur-sm transition-colors ${
								isDark
									? "bg-gray-700/50 hover:bg-gray-600/50"
									: "bg-white hover:bg-gray-50 shadow-md"
							}`}
						>
							<div className="flex items-center space-x-3">
								{skill.icon}
								<span className="font-medium">
									{skill.name}
								</span>
							</div>
						</motion.div>
					))}
				</div>
			</section>

			{/* Services Section */}
			<section
				className={`container mx-auto px-6 py-12 ${
					isDark ? "bg-gray-800/40" : "bg-gray-50"
				}`}
			>
				<h2 className="text-2xl md:text-3xl font-bold mb-6">
					What Solutions I Provide
				</h2>
				<div className="grid md:grid-cols-2 gap-4">
					<ul className="list-inside space-y-2">
						<li>
							Custom Cross-Platform Apps using React Native and
							Flutter for iOS and Android.
						</li>
						<li>
							Mobile App Development from UI/UX to backend
							integration and deployments.
						</li>
						<li>
							New project development, takeover of existing
							projects, and bug fixing.
						</li>
						<li>
							API integration with REST APIs, GraphQL, and Apollo
							Client.
						</li>
						<li>
							Firebase integration: Authentication, Firestore,
							Cloud Functions, Push Notifications.
						</li>
					</ul>
					<ul className="list-inside space-y-2">
						<li>
							App publishing to Play Store and App Store,
							including OTA updates via CodePush.
						</li>
						<li>
							Real-time data, push notifications, and crash
							monitoring through Sentry.
						</li>
						<li>
							Performance optimization ensuring faster load time
							and smooth animations.
						</li>
						<li>
							Clear architecture, deliverable milestones, and
							clean documentation.
						</li>
						<li>
							Continuous support: new features, patches, and
							improvements.
						</li>
					</ul>
				</div>
			</section>

			{/* Projects Section */}
			<section className="container mx-auto px-6 py-16">
				<h2 className="text-3xl font-bold mb-12">Featured Projects</h2>
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{projects.map((project, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.3, delay: index * 0.1 }}
							onClick={() => openProject(project)}
							className={`cursor-pointer rounded-xl overflow-hidden hover:transform hover:scale-105 transition-transform duration-300 ${
								isDark ? "bg-gray-800" : "bg-white shadow-lg"
							}`}
						>
							<div className="relative w-full h-48">
								<NextImage
									src={project.images[0]}
									alt={project.title}
									fill
									className="object-cover"
								/>
							</div>
							<div className="p-6">
								<h3 className="text-xl font-bold mb-3">
									{project.title}
								</h3>
								<p
									className={`mb-4 ${
										isDark
											? "text-gray-400"
											: "text-gray-600"
									}`}
								>
									{project.description}
								</p>
								<div className="flex flex-wrap gap-2">
									{project.tags.map((tag, tagIndex) => (
										<span
											key={tagIndex}
											className={`px-3 py-1 rounded-full text-sm ${
												isDark
													? "bg-gray-700"
													: "bg-gray-100"
											}`}
										>
											{tag}
										</span>
									))}
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</section>

			{/* Project Modal */}
			{/* Experience & Education Section */}
			<section
				className={`container mx-auto px-6 py-16 ${
					isDark ? "bg-gray-800/50" : "bg-white"
				}`}
			>
				<h2 className="text-3xl font-bold mb-8">
					Professional Experience
				</h2>
				<div className="space-y-6">
					{/* N-iX USA */}
					<div
						className={`p-6 rounded-lg ${
							isDark ? "bg-gray-700/50" : "bg-gray-50"
						}`}
					>
						<h3 className="text-xl font-semibold">
							N-iX USA — Mobile App Developer
						</h3>
						<p className="text-sm text-gray-400 mb-2">
							Feb 2023 — Oct 2025 • Enterprise Consulting / SaaS
						</p>
						<ul className="list-disc list-inside space-y-1 text-sm">
							<li>
								Delivered mobile solutions for enterprise
								clients with a React Native-first approach.
							</li>
							<li>
								Implemented multi-step forms, data
								visualization, and role-based dashboards.
							</li>
							<li>
								Set up CI/CD pipelines for mobile builds and
								releases.
							</li>
							<li>
								Collaborated with UI/UX designers to maintain
								pixel-perfect layouts across devices.
							</li>
							<li>
								Professional SaaS design with light/dark mode
								support, consistent iconography, and responsive
								layouts
							</li>
						</ul>
					</div>

					{/* Chetu */}
					<div
						className={`p-6 rounded-lg ${
							isDark ? "bg-gray-700/50" : "bg-gray-50"
						}`}
					>
						<h3 className="text-xl font-semibold">
							Chetu, Inc. — Software Engineer (Mobile Focus)
						</h3>
						<p className="text-sm text-gray-400 mb-2">
							Nov 2018 — Jan 2023 • E-commerce / SaaS Platforms
						</p>
						<ul className="list-disc list-inside space-y-1 text-sm">
							<li>
								Developed cross-platform mobile apps with
								Flutter, focusing on high-performance UI
								rendering.
							</li>
							<li>
								Implemented product listing, shopping cart,
								secure checkout, and order tracking features.
							</li>
							<li>
								Assisted React Native teams during component
								refactoring and state-management improvements.
							</li>
							<li>
								Improved UI consistency across platforms using
								shared design systems.
							</li>
							<li>
								Modern e-commerce theme with card-based layouts,
								subtle animations, and brand-focused visuals.
							</li>
						</ul>
					</div>

					{/* Intellectsoft */}
					<div
						className={`p-6 rounded-lg ${
							isDark ? "bg-gray-700/50" : "bg-gray-50"
						}`}
					>
						<h3 className="text-xl font-semibold">
							Intellectsoft US — Mobile Software Engineer
						</h3>
						<p className="text-sm text-gray-400 mb-2">
							Jan 2017 — Oct 2018 • Healthcare / Business Services
						</p>
						<ul className="list-disc list-inside space-y-1 text-sm">
							<li>
								Built and maintained healthcare and business
								workflow mobile applications using React Native.
							</li>
							<li>
								Implemented appointment scheduling, document
								uploads, offline caching, and notifications.
							</li>
							<li>
								Solved slow network issues by implementing
								offline-first strategies and local storage
								synchronization.
							</li>
							<li>
								Ensured compliance with basic healthcare data
								security standards through encrypted storage and
								secure APIs.
							</li>
							<li>
								Minimal and user-friendly design with calm color
								palettes, large touch targets, and accessibility
								support
							</li>
						</ul>
					</div>

					{/* Yondu */}
					<div
						className={`p-6 rounded-lg ${
							isDark ? "bg-gray-700/50" : "bg-gray-50"
						}`}
					>
						<h3 className="text-xl font-semibold">
							Yondu, Inc — Junior Mobile Developer
						</h3>
						<p className="text-sm text-gray-400 mb-2">
							Feb 2015 — Feb 2017 • Banking / FinTech
						</p>
						<ul className="list-disc list-inside space-y-1 text-sm">
							<li>
								Assisted in developing mobile applications for
								financial services clients using React Native.
							</li>
							<li>
								Implemented account management, transaction
								history, and push notifications.
							</li>
							<li>
								Integrated Firebase services for crash
								reporting, authentication, and analytics.
							</li>
							<li>
								Worked on improving app stability by fixing
								edge-case crashes and improving error handling.
							</li>
							<li>
								Financial / corporate UI with high-contrast
								colors, brand-aligned styles, and form-heavy
								layouts.
							</li>
						</ul>
					</div>

					{/* Exist Software Labs */}
					<div
						className={`p-6 rounded-lg ${
							isDark ? "bg-gray-700/50" : "bg-gray-50"
						}`}
					>
						<h3 className="text-xl font-semibold">
							Exist Software Labs — Mobile Application Developer
						</h3>
						<p className="text-sm text-gray-400 mb-2">
							May 2013 — Jan 2015 • Enterprise Solutions
						</p>
						<ul className="list-disc list-inside space-y-1 text-sm">
							<li>
								Developed cross-platform mobile applications
								using React Native with reusable, modular
								components.
							</li>
							<li>
								Implemented authentication, role-based access
								control, and secure API communication.
							</li>
							<li>
								Built features such as employee management,
								payroll summaries, real-time notifications, and
								report dashboards.
							</li>
							<li>
								Solved performance issues by optimizing list
								rendering (FlatList, memoization) and reducing
								unnecessary re-renders.
							</li>
							<li>
								Clean enterprise design using Material Design,
								consistent spacing, neutral colors, and
								accessibility-friendly typography.
							</li>
						</ul>
					</div>
				</div>

				{/* Education */}
				<div className="mt-8 p-6 rounded-lg">
					<h4 className="text-lg font-bold">Education</h4>
					<p className="text-sm text-gray-400">
						Bachelor's Degree in Computer Science, Polytechnic
						University of the Philippines
					</p>
				</div>
			</section>

			<AnimatePresence>
				{selectedProject && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 bg-black/90 z-50 overflow-hidden"
						onClick={() => setSelectedProject(null)}
					>
						<motion.div
							initial={{ scale: 0.9, y: 20 }}
							animate={{ scale: 1, y: 0 }}
							exit={{ scale: 0.9, y: 20 }}
							onClick={(e) => e.stopPropagation()}
							className={`mx-auto h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent 
                    ${isDark ? "bg-gray-800" : "bg-white"}
                    sm:max-w-[640px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1280px]`}
						>
							{/* Header - Fixed */}
							<div
								className={`sticky top-0 z-10 p-4 md:p-6 backdrop-blur-sm 
                    ${isDark ? "bg-gray-800/80" : "bg-white/80"} 
                    border-b border-gray-200 dark:border-gray-700`}
							>
								<div className="flex justify-between items-center">
									<h3 className="text-xl md:text-2xl font-bold line-clamp-1">
										{selectedProject.title}
									</h3>
									<button
										onClick={() => setSelectedProject(null)}
										className={`p-2 rounded-full transition-colors
                                ${
									isDark
										? "hover:bg-gray-700"
										: "hover:bg-gray-100"
								}`}
									>
										<X className="w-5 h-5 md:w-6 md:h-6" />
									</button>
								</div>
							</div>

							{/* Content - Scrollable */}
							<div className="p-4 md:p-6">
								{/* Image Gallery */}
								<div className="relative mb-6 md:mb-8">
									<div className="relative w-full h-[40vh] md:h-[70vh]">
										<NextImage
											key={currentImageIndex}
											src={
												selectedProject.images[
													currentImageIndex
												]
											}
											alt={`${
												selectedProject.title
											} - Image ${currentImageIndex + 1}`}
											fill
											className="rounded-lg object-contain"
											quality={100}
											priority
										/>
									</div>

									{/* Navigation Arrows - Hidden on Mobile Touch */}
									<div className="hidden md:block">
										<button
											onClick={(e) => {
												e.stopPropagation();
												prevImage(e);
											}}
											className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 
                                    p-2 md:p-3 rounded-full bg-black/50 hover:bg-black/75 transition-colors"
										>
											<ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-white" />
										</button>
										<button
											onClick={(e) => {
												e.stopPropagation();
												nextImage(e);
											}}
											className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 
                                    p-2 md:p-3 rounded-full bg-black/50 hover:bg-black/75 transition-colors"
										>
											<ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
										</button>
									</div>

									{/* Image Indicators - Improved for Touch */}
									<div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
										{selectedProject.images.map(
											(_, index) => (
												<button
													key={index}
													onClick={(e) => {
														e.stopPropagation();
														setCurrentImageIndex(
															index
														);
													}}
													className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-colors 
                                        ${
											currentImageIndex === index
												? "bg-white"
												: "bg-white/50 hover:bg-white/75"
										}`}
												/>
											)
										)}
									</div>
								</div>

								{/* Project Details */}
								<div
									className={`space-y-6 md:space-y-8 ${
										isDark
											? "text-gray-300"
											: "text-gray-600"
									}`}
								>
									<p className="text-base md:text-lg leading-relaxed">
										{selectedProject.longDescription}
									</p>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
										<div className="space-y-3">
											<h4 className="text-lg md:text-xl font-bold">
												Technologies
											</h4>
											<div className="flex flex-wrap gap-2">
												{selectedProject.technologies.map(
													(tech, index) => (
														<span
															key={index}
															className={`px-3 py-1.5 rounded-full text-sm
                                                ${
													isDark
														? "bg-gray-700"
														: "bg-gray-100"
												}
                                                transition-colors`}
														>
															{tech}
														</span>
													)
												)}
											</div>
										</div>

										<div className="space-y-3">
											<h4 className="text-lg md:text-xl font-bold">
												Key Metrics
											</h4>
											<ul className="space-y-2">
												{selectedProject.metrics.map(
													(metric, index) => (
														<li
															key={index}
															className="flex items-center text-sm md:text-base"
														>
															<span className="mr-2 text-blue-500">
																•
															</span>
															{metric}
														</li>
													)
												)}
											</ul>
										</div>
									</div>

									{/* Links Section */}
									{selectedProject.links && (
										<div className="pt-4 md:pt-6">
											<h4 className="text-lg md:text-xl font-bold mb-4">
												Project Links
											</h4>
											<div className="flex flex-wrap gap-3">
												{selectedProject.links.map(
													(link, index) => (
														<a
															key={index}
															href={link.url}
															target="_blank"
															rel="noopener noreferrer"
															className={`px-4 py-2 rounded-lg text-sm md:text-base 
                                                ${
													isDark
														? "bg-blue-600 hover:bg-blue-700"
														: "bg-blue-500 hover:bg-blue-600"
												} text-white transition-colors`}
														>
															{link.title}
														</a>
													)
												)}
											</div>
										</div>
									)}
								</div>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Contact Section */}
			<footer
				className={`${isDark ? "bg-gray-800/50" : "bg-gray-50"} py-16`}
			>
				<div className="container mx-auto px-6">
					<div className="max-w-4xl mx-auto text-center">
						<motion.div
							initial={{ y: 20, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							transition={{ duration: 0.5 }}
							viewport={{ once: true }}
							className="mb-12"
						>
							<h2 className="text-3xl font-bold mb-8">
								Let's Connect
							</h2>
							<p
								className={`text-xl mb-8 ${
									isDark ? "text-gray-300" : "text-gray-600"
								}`}
							>
								Interested in mobile app development or need a
								technical consultation?
							</p>
						</motion.div>

						{/* Social Links */}
						<motion.div
							initial={{ y: 20, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							transition={{ duration: 0.5, delay: 0.2 }}
							viewport={{ once: true }}
							className="flex justify-center space-x-6"
						>
							{/* <a
								href="https://github.com/dreamHigh00"
								target="_blank"
								rel="noopener noreferrer"
								className={`p-3 rounded-full transition-colors ${
									isDark
										? "bg-gray-700 hover:bg-gray-600"
										: "bg-gray-200 hover:bg-gray-300"
								}`}
							>
								<Github className="w-6 h-6" />
							</a> */}
							{/* <a
								href="https://www.linkedin.com/in/volodymyr-bozhlarovskyi-867a67355/"
								target="_blank"
								rel="noopener noreferrer"
								className={`p-3 rounded-full transition-colors ${
									isDark
										? "bg-gray-700 hover:bg-gray-600"
										: "bg-gray-200 hover:bg-gray-300"
								}`}
							>
								<Linkedin className="w-6 h-6" />
							</a> */}
							<a
								href="mailto:kondev0213@gmail.com"
								className={`p-3 rounded-full transition-colors ${
									isDark
										? "bg-gray-700 hover:bg-gray-600"
										: "bg-gray-200 hover:bg-gray-300"
								}`}
							>
								<Mail className="w-6 h-6" />
							</a>
						</motion.div>

						{/* Copyright */}
						<div
							className={`mt-12 text-sm ${
								isDark ? "text-gray-400" : "text-gray-600"
							}`}
						>
							© {new Date().getFullYear()} All rights reserved.
						</div>
					</div>
				</div>
			</footer>
		</div>
	);
}
