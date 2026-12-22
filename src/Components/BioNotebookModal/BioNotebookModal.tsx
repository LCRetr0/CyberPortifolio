import { useEffect, useState } from "react";
import "./BioNotebookModal.css";

type BioNotebookModalProps = {
	isOpen: boolean;
	onClose: () => void;
};

type Tab = "bio" | "vivo" | "stack";

const PROJECTS = [
	"Hitbox.blog — gaming and geek news platform built for scalability, performance, and maintainability.",
	"Monthly newsletter at Vivo (Telefónica Brasil) highlighting automation initiatives, process improvements, and team achievements.",
	"Coordinated Point of Origin (PO) validation and Activation Acceptance (LIB) procedures for Radio Frequency (RF) network deployments.",
	"Automated reporting solution for field operation incidents and deployment tracking.",
];

const VIVO_RESPONSIBILITIES = [
	"Supported technical integration and operational acceptance of 4G LTE and 5G mobile network sites.",
	"Collaborated with field teams, vendors, RF engineers, transmission specialists, and infrastructure teams to keep milestones on track.",
	"Participated in site acceptance and operational release activities prior to commercial activation.",
	"Monitored rollout pipelines with vendors, contractors, and field engineering teams to support SLA compliance.",
	"Assisted in tracking and resolving technical pending items (punch lists) to reduce deployment bottlenecks.",
	"Monitored deployment KPIs and project progress indicators for reporting and decision-making.",
	"Supported asset inventory management and operational controls across infrastructure, transmission, and RF domains.",
	"Updated deployment status in internal telecommunications project management systems.",
];

const TECH_STACK = [
	{ label: "Backend", value: "Java, Spring Boot, Spring Data JPA, Hibernate, Spring Security, PHP, Python" },
	{ label: "Frontend", value: "React, JavaScript, HTML5, CSS3, Thymeleaf" },
	{ label: "Databases", value: "PostgreSQL, MySQL, SQL" },
	{
		label: "Engineering",
		value: "REST APIs, MVC Architecture, Auth & Authorization, Session Management, Form Validation, CRUD, Database Modeling, OOP, SOLID, Clean Code, Unit Testing",
	},
	{ label: "Tools & DevOps", value: "Git, GitHub, Docker" },
	{
		label: "Areas",
		value: "Full-Stack Development, System Automation, Network Automation, Software Engineering, Agile Methodologies, Web Applications",
	},
];

export function BioNotebookModal({ isOpen, onClose }: BioNotebookModalProps) {
	const [tab, setTab] = useState<Tab>("bio");

	useEffect(() => {
		if (!isOpen) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	return (
		<div className="Notebook-backdrop" onClick={onClose}>
			<div
				className="Notebook-window"
				role="dialog"
				aria-modal="true"
				aria-label="Operator Notebook"
				onClick={(e) => e.stopPropagation()}
			>
				<header className="Notebook-header">
					<div>
						<div className="Notebook-title">OPERATOR_NOTEBOOK.MD</div>
						<div className="Notebook-subtitle">
							Full-Stack Developer & Software Engineering | Computer Science Student | Network Automation
						</div>
					</div>
					<button type="button" className="Notebook-close" onClick={onClose}>
						[X]
					</button>
				</header>

				<nav className="Notebook-tabs">
					<button
						type="button"
						className={tab === "bio" ? "is-active" : ""}
						onClick={() => setTab("bio")}
					>
						Biography & Projects
					</button>
					<button
						type="button"
						className={tab === "vivo" ? "is-active" : ""}
						onClick={() => setTab("vivo")}
					>
						Vivo Experience
					</button>
					<button
						type="button"
						className={tab === "stack" ? "is-active" : ""}
						onClick={() => setTab("stack")}
					>
						Technical Focus & Stack
					</button>
				</nav>

				<div className="Notebook-content">
					{tab === "bio" && (
						<>
							<p>
								Full-Stack Developer and Software Engineering student with 1+ year of experience building
								scalable, distributed, and high-performance web applications, along with experience in
								network process automation and telecommunications operations.
							</p>
							<p>
								Currently pursuing a Bachelor's Degree in Computer Science, developing a strong
								foundation in Software Engineering, Algorithms, Data Structures, Computer Networks,
								Database Systems, and Distributed Systems.
							</p>
							<h3>Some Projects I Have Built</h3>
							<ul>
								{PROJECTS.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</>
					)}

					{tab === "vivo" && (
						<>
							<h3>Mobile Network Deployment Engineering Intern | Vivo (Telefónica Brasil)</h3>
							<p>
								Supporting the deployment and integration of 4G/5G mobile network infrastructure
								projects, working with field teams, vendors, and engineering stakeholders to ensure
								on-time delivery and quality standards.
							</p>
							<h4>Key Responsibilities & Achievements</h4>
							<ul>
								{VIVO_RESPONSIBILITIES.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
							<p className="Notebook-meta">
								<strong>Technical Background:</strong> Java, Spring Boot, PHP, SQL, Git, GitHub, REST
								APIs, Process Automation, Network Automation, React (Learning).
							</p>
						</>
					)}

					{tab === "stack" && (
						<>
							<h3>Technical Focus</h3>
							<p>
								Specialized in Java (Spring Boot), PHP, and React, with a strong interest in Clean
								Architecture, scalable application design, system automation, and cloud technologies.
							</p>
							<p>
								Strong technical communication and problem-solving skills, helping teams evaluate
								trade-offs and align technical solutions with business objectives. Value collaboration,
								continuous learning, and knowledge sharing.
							</p>
							<h3>Tech Stack</h3>
							<dl className="Notebook-stack">
								{TECH_STACK.map((row) => (
									<div key={row.label} className="Notebook-stack-row">
										<dt>{row.label}</dt>
										<dd>{row.value}</dd>
									</div>
								))}
							</dl>
						</>
					)}
				</div>
			</div>
		</div>
	);
}

export default BioNotebookModal;
