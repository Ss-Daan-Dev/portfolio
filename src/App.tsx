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
	Github,
	Linkedin,
	ChevronLeft,
	ChevronRight,
} from "lucide-react";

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

function App() {
	const [isDark, setIsDark] = useState(true);
	const [selectedProject, setSelectedProject] = useState<Project | null>(null);
	const [currentImageIndex, setCurrentImageIndex] = useState(0);

	const skills = [
		{ name: "AI Agents", icon: <Brain className="w-6 h-6" />, category: "AI" },
		{ name: "LangChain", icon: <Bot className="w-6 h-6" />, category: "AI" },
		{
			name: "OpenAI/ChatGPT",
			icon: <MessageSquare className="w-6 h-6" />,
			category: "AI",
		},
		{ name: "Voice AI", icon: <Mic className="w-6 h-6" />, category: "AI" },
		{
			name: "Generative AI",
			icon: <Image className="w-6 h-6" />,
			category: "AI",
		},
		{
			name: "React/Next.js",
			icon: <Code className="w-6 h-6" />,
			category: "Frontend",
		},
		{
			name: "Node.js",
			icon: <Terminal className="w-6 h-6" />,
			category: "Backend",
		},
		{ name: "Python", icon: <Code className="w-6 h-6" />, category: "Backend" },
		{
			name: "Web Scraping",
			icon: <Globe className="w-6 h-6" />,
			category: "Tools",
		},
		{
			name: "Full Stack",
			icon: <Database className="w-6 h-6" />,
			category: "Development",
		},
	];

	const projects = [
		{
			title: "AI Voice Agent Platform",
			description:
				"Developed an intelligent voice agent system using Retell.ai and LangChain for natural conversations.",
			longDescription:
				"This advanced voice agent platform leverages Retell.ai and LangChain to create natural, context-aware conversations. The system features real-time voice processing, emotion detection, and dynamic response generation. Key achievements include reducing customer service response times by 60% and handling over 1000 concurrent conversations.",
			tags: ["Voice AI", "LangChain", "Retell.ai"],
			images: [
				"https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
			],
			technologies: ["Node.js", "WebSocket", "Redis", "Docker"],
			metrics: [
				"95% user satisfaction",
				"60% faster response times",
				"40% cost reduction",
			],
		},
		{
			title: "Customer Service Voice AI",
			description:
				"Built an advanced voice AI system for customer service automation using Retell.ai.",
			longDescription:
				"A sophisticated voice AI platform specifically designed for customer service automation. The system handles complex customer inquiries, processes natural language in real-time, and maintains context throughout conversations. Features include sentiment analysis, automatic escalation, and multilingual support.",
			tags: ["Voice AI", "Retell.ai", "NLP"],
			images: [
				"https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80",
			],
			technologies: ["Python", "FastAPI", "Redis", "Docker"],
			metrics: ["90% resolution rate", "24/7 availability", "50% cost savings"],
		},
		{
			title: "Image Generation AI",
			description:
				"Created an AI-powered image generation platform integrating multiple generative AI models.",
			longDescription:
				"A cutting-edge image generation platform that combines multiple AI models including DALL-E, Stable Diffusion, and custom fine-tuned models. The platform offers advanced features like style transfer, image editing, and batch processing. It includes a robust API for enterprise integration.",
			tags: ["Generative AI", "OpenAI", "React"],
			images: [
				"https://images.unsplash.com/photo-1547954575-855750c57bd3?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1561736778-92e52a7769ef?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?auto=format&fit=crop&w=800&q=80",
			],
			technologies: ["Python", "PyTorch", "React", "AWS"],
			metrics: ["1M+ images generated", "99.9% uptime", "50K+ active users"],
		},
		{
			title: "Enterprise Chatbot Platform",
			description:
				"Developed a scalable enterprise chatbot platform with advanced NLP capabilities.",
			longDescription:
				"An enterprise-grade chatbot platform that handles complex business logic and integrates with multiple backend systems. Features include intent recognition, entity extraction, and workflow automation. The system supports multiple deployment options and includes detailed analytics.",
			tags: ["ChatGPT", "LangChain", "Enterprise"],
			images: [
				"https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=800&q=80",
			],
			technologies: ["TypeScript", "OpenAI", "MongoDB", "Express"],
			metrics: [
				"85% query resolution",
				"500K+ conversations",
				"40% support cost reduction",
			],
		},
		{
			title: "AI Customer Support Bot",
			description:
				"Built an intelligent customer support chatbot using LangChain and GPT-4.",
			longDescription:
				"A sophisticated customer support chatbot that leverages LangChain and GPT-4 for human-like interactions. The system features context awareness, knowledge base integration, and automatic ticket creation. It includes advanced features like sentiment analysis and priority routing.",
			tags: ["ChatGPT", "LangChain", "Support"],
			images: [
				"https://images.unsplash.com/photo-1531498860502-7c67cf02f657?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1535378719329-f0a8b9a42152?auto=format&fit=crop&w=800&q=80",
			],
			technologies: ["Node.js", "GPT-4", "PostgreSQL", "Redis"],
			metrics: [
				"95% accuracy rate",
				"30% faster resolution",
				"24/7 availability",
			],
		},
		{
			title: "E-commerce AI Assistant",
			description:
				"Created an AI-powered shopping assistant for personalized recommendations.",
			longDescription:
				"An intelligent e-commerce assistant that provides personalized product recommendations and handles customer inquiries. The system uses advanced NLP for understanding product requirements and user preferences. Features include visual search, price tracking, and inventory management.",
			tags: ["ChatGPT", "LangChain", "E-commerce"],
			images: [
				"https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
				"https://images.unsplash.com/photo-1524508762098-fd966ffb6ef9?auto=format&fit=crop&w=800&q=80",
			],
			technologies: ["Next.js", "OpenAI", "Elasticsearch", "AWS"],
			metrics: [
				"40% higher conversion",
				"2M+ recommendations",
				"60% engagement rate",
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
				{isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
			</button>

			{/* Hero Section with Avatar */}
			<header className="container mx-auto px-6 py-16 md:py-32">
				<div className="max-w-4xl mx-auto text-center">
					<motion.div
						initial={{ scale: 0 }}
						animate={{ scale: 1 }}
						transition={{ type: "spring", duration: 0.5 }}
						className="mb-8"
					>
						<img
							src="/imagephoto_5370970742860147311_y.jpg"
							alt="Profile"
							className="w-32 h-32 rounded-full mx-auto border-4 border-blue-500 shadow-xl"
						/>
					</motion.div>
					<motion.h1
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ duration: 0.5 }}
						className="text-4xl md:text-6xl font-bold mb-6"
					>
						AI & Full Stack Developer
					</motion.h1>
					<motion.p
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ duration: 0.5, delay: 0.2 }}
						className={`text-xl ${
							isDark ? "text-gray-300" : "text-gray-600"
						} mb-8`}
					>
						Specializing in AI agents, voice interfaces, and intelligent
						systems. Building the future of human-computer interaction.
					</motion.p>
				</div>
			</header>

			{/* Skills Section */}
			<section
				className={`container mx-auto px-6 py-16 ${
					isDark ? "bg-gray-800/50" : "bg-gray-50"
				}`}
			>
				<h2 className="text-3xl font-bold mb-12">Technical Expertise</h2>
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
								<span className="font-medium">{skill.name}</span>
							</div>
						</motion.div>
					))}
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
							<img
								src={project.images[0]}
								alt={project.title}
								className="w-full h-48 object-cover"
							/>
							<div className="p-6">
								<h3 className="text-xl font-bold mb-3">{project.title}</h3>
								<p
									className={`mb-4 ${
										isDark ? "text-gray-400" : "text-gray-600"
									}`}
								>
									{project.description}
								</p>
								<div className="flex flex-wrap gap-2">
									{project.tags.map((tag, tagIndex) => (
										<span
											key={tagIndex}
											className={`px-3 py-1 rounded-full text-sm ${
												isDark ? "bg-gray-700" : "bg-gray-100"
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
			<AnimatePresence>
				{selectedProject && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
						onClick={() => setSelectedProject(null)}
					>
						<motion.div
							initial={{ scale: 0.9, y: 20 }}
							animate={{ scale: 1, y: 0 }}
							exit={{ scale: 0.9, y: 20 }}
							onClick={(e) => e.stopPropagation()}
							className={`max-w-2xl w-full rounded-2xl p-6 ${
								isDark ? "bg-gray-800" : "bg-white"
							}`}
						>
							<div className="flex justify-between items-start mb-4">
								<h3 className="text-2xl font-bold">{selectedProject.title}</h3>
								<button
									onClick={() => setSelectedProject(null)}
									className={`p-1 rounded-full ${
										isDark ? "hover:bg-gray-700" : "hover:bg-gray-100"
									}`}
								>
									<X className="w-6 h-6" />
								</button>
							</div>

							{/* Image Slideshow */}
							<div className="relative mb-6">
								<motion.img
									key={currentImageIndex}
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									src={selectedProject.images[currentImageIndex]}
									alt={`${selectedProject.title} - Image ${
										currentImageIndex + 1
									}`}
									className="w-full h-64 object-cover rounded-lg"
								/>

								{/* Navigation Arrows */}
								<button
									onClick={(e) => {
										e.stopPropagation();
										prevImage(e);
									}}
									className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/75 transition-colors"
								>
									<ChevronLeft className="w-6 h-6 text-white" />
								</button>
								<button
									onClick={(e) => {
										e.stopPropagation();
										nextImage(e);
									}}
									className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/75 transition-colors"
								>
									<ChevronRight className="w-6 h-6 text-white" />
								</button>

								{/* Image Indicators */}
								<div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
									{selectedProject.images.map((_, index) => (
										<div
											key={index}
											className={`w-2 h-2 rounded-full transition-colors ${
												index === currentImageIndex ? "bg-white" : "bg-white/50"
											}`}
										/>
									))}
								</div>
							</div>

							<p
								className={`mb-6 ${isDark ? "text-gray-300" : "text-gray-600"}`}
							>
								{selectedProject.longDescription}
							</p>
							<div className="mb-6">
								<h4 className="font-semibold mb-2">Technologies Used:</h4>
								<div className="flex flex-wrap gap-2">
									{selectedProject.technologies.map((tech, index) => (
										<span
											key={index}
											className={`px-3 py-1 rounded-full text-sm ${
												isDark ? "bg-gray-700" : "bg-gray-100"
											}`}
										>
											{tech}
										</span>
									))}
								</div>
							</div>
							<div>
								<h4 className="font-semibold mb-2">Key Metrics:</h4>
								<ul
									className={`list-disc list-inside ${
										isDark ? "text-gray-300" : "text-gray-600"
									}`}
								>
									{selectedProject.metrics.map((metric, index) => (
										<li key={index}>{metric}</li>
									))}
								</ul>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Contact Section */}
			<footer className={`${isDark ? "bg-gray-800/50" : "bg-gray-50"} py-16`}>
				<div className="container mx-auto px-6">
					<div className="max-w-4xl mx-auto text-center">
						<motion.div
							initial={{ y: 20, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							transition={{ duration: 0.5 }}
							viewport={{ once: true }}
							className="mb-12"
						>
							<h2 className="text-3xl font-bold mb-8">Let's Connect</h2>
							<p
								className={`text-xl mb-8 ${
									isDark ? "text-gray-300" : "text-gray-600"
								}`}
							>
								Interested in AI development or need a technical consultation?
							</p>
							<button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
								Get in Touch
							</button>
						</motion.div>

						{/* Social Links */}
						<motion.div
							initial={{ y: 20, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							transition={{ duration: 0.5, delay: 0.2 }}
							viewport={{ once: true }}
							className="flex justify-center space-x-6"
						>
							<a
								href="https://github.com/yourusername"
								target="_blank"
								rel="noopener noreferrer"
								className={`p-3 rounded-full transition-colors ${
									isDark
										? "bg-gray-700 hover:bg-gray-600"
										: "bg-gray-200 hover:bg-gray-300"
								}`}
							>
								<Github className="w-6 h-6" />
							</a>
							<a
								href="https://linkedin.com/in/yourusername"
								target="_blank"
								rel="noopener noreferrer"
								className={`p-3 rounded-full transition-colors ${
									isDark
										? "bg-gray-700 hover:bg-gray-600"
										: "bg-gray-200 hover:bg-gray-300"
								}`}
							>
								<Linkedin className="w-6 h-6" />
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

export default App;
