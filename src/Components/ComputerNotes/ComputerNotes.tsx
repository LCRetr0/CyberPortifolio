import { useEffect, useMemo, useState } from "react";
import "./ComputerNotes.css";
import { DEFAULT_PROJECTS, type ProjectItem } from "./Projects";

type ComputerNotesProps = {
	onClose?: () => void;
	title?: string;
	projects?: ProjectItem[];
};

const GRID_SIZE = 7;

type BorderCoord = {
	row: number;
	col: number;
	key: string;
};

// loop to 7x7 to create the container
function buildPerimeterOrder(): BorderCoord[] {
	const last = GRID_SIZE - 1;
	const top: BorderCoord[] = [];
	const right: BorderCoord[] = [];
	const bottom: BorderCoord[] = [];
	const left: BorderCoord[] = [];

	for (let i = 0; i < GRID_SIZE; i++) {
		for (let j = 0; j < GRID_SIZE; j++) {
			if (i === 0) top.push({ row: i, col: j, key: `${i}-${j}` });
			else if (j === last) right.push({ row: i, col: j, key: `${i}-${j}` });
			else if (i === last) bottom.unshift({ row: i, col: j, key: `${i}-${j}` });
			else if (j === 0) left.unshift({ row: i, col: j, key: `${i}-${j}` });
		}
	}

	return [...top, ...right, ...bottom, ...left];
}

type BorderBuilderProps = {
	durationMs?: number;
	onComplete: () => void;
	onCancel: () => void;
};

export function ComputerNotesBorderBuilder({
	durationMs = 10_000,
	onComplete,
	onCancel,
}: BorderBuilderProps) {
	const perimeter = useMemo(() => buildPerimeterOrder(), []);
	const totalBorder = perimeter.length;
	const [revealedCount, setRevealedCount] = useState(0);

	useEffect(() => {
		const stepMs = durationMs / totalBorder;
		let current = 0;

		const intervalId = window.setInterval(() => {
			current += 1;
			setRevealedCount(current);

			if (current >= totalBorder) {
				window.clearInterval(intervalId);
				onComplete();
			}
		}, stepMs);

		return () => window.clearInterval(intervalId);
	}, [durationMs, totalBorder, onComplete]);

	const orderByKey = useMemo(() => {
		const map = new Map<string, number>();
		perimeter.forEach((coord, idx) => map.set(coord.key, idx));
		return map;
	}, [perimeter]);

	const progressPct = Math.round((revealedCount / totalBorder) * 100);

	return (
		<div className="computer-notes-build-overlay" onClick={onCancel}>
			<div
				className="computer-notes-build-header"
				onClick={(e) => e.stopPropagation()}
			>
				<span>
					Formando bordas... {progressPct}% ({revealedCount}/{totalBorder})
				</span>
				<div className="computer-notes-controls">
					<button
						type="button"
						className="computer-notes-btn"
						onClick={onComplete}
					>
						Skip
					</button>
					<button
						type="button"
						className="computer-notes-close"
						onClick={onCancel}
					>
						X
					</button>
				</div>
			</div>

			<div
				className="computer-notes-build-frame"
				onClick={(e) => e.stopPropagation()}
			>
				{/* Top line */}
				<div className="build-edge-row">
					{Array.from({ length: GRID_SIZE }, (_, j) => {
						const idx = orderByKey.get(`0-${j}`) ?? -1;
						const active = idx !== -1 && idx < revealedCount;
						return (
							<span
								key={`0-${j}`}
								className={`build-dash ${active ? "build-dash--active" : ""}`}
							>
								{active ? "-" : ""}
							</span>
						);
					})}
				</div>

				{/* Laterais + miolo */}
				<div className="build-middle-row">
					<div className="build-edge-col">
						{[1, 2, 3, 4, 5].map((i) => {
							const idx = orderByKey.get(`${i}-0`) ?? -1;
							const active = idx !== -1 && idx < revealedCount;
							return (
								<span
									key={`${i}-0`}
									className={`build-dash ${active ? "build-dash--active" : ""}`}
								>
									{active ? "-" : ""}
								</span>
							);
						})}
					</div>

					<div className="build-inner-preview">
						<span>CONSTRUINDO CONTAINER...</span>
					</div>

					<div className="build-edge-col">
						{[1, 2, 3, 4, 5].map((i) => {
							const idx = orderByKey.get(`${i}-${GRID_SIZE - 1}`) ?? -1;
							const active = idx !== -1 && idx < revealedCount;
							return (
								<span
									key={`${i}-${GRID_SIZE - 1}`}
									className={`build-dash ${active ? "build-dash--active" : ""}`}
								>
									{active ? "-" : ""}
								</span>
							);
						})}
					</div>
				</div>

				{/* Down line */}
				<div className="build-edge-row">
					{Array.from({ length: GRID_SIZE }, (_, j) => {
						const idx = orderByKey.get(`${GRID_SIZE - 1}-${j}`) ?? -1;
						const active = idx !== -1 && idx < revealedCount;
						return (
							<span
								key={`${GRID_SIZE - 1}-${j}`}
								className={`build-dash ${active ? "build-dash--active" : ""}`}
							>
								{active ? "-" : ""}
							</span>
						);
					})}
				</div>
			</div>
		</div>
	);
}

function ComputerNotes({
	onClose,
	title = "ComputerNotes",
	projects = DEFAULT_PROJECTS,
}: ComputerNotesProps) {
	return (
		<div className="computer-notes-backdrop" onClick={onClose}>
			<div
				className="computer-notes-window"
				onClick={(e) => e.stopPropagation()}
			>
				<div className="computer-notes-topbar">
					<span className="computer-notes-title">{title}</span>

					<div className="computer-notes-controls">
						{onClose && (
							<button
								type="button"
								className="computer-notes-close"
								onClick={onClose}
							>
								X
							</button>
						)}
					</div>
				</div>

				<div className="computer-notes-grid">
	{projects.map((project) => {
		const href = project.repoUrl ?? project.url;
		const content = (
			<>
				<span className="project-name">{project.name}</span>
				<img
					src={project.badgeSrc}
					alt={project.name}
					loading="lazy"
					className="project-badge"
				/>
				{href && <span className="project-repo-link">Abrir repo ↗</span>}
			</>
		);

		return href ? (
			<a
				key={project.name}
				href={href}
				target="_blank"
				rel="noopener noreferrer"
				className="notes-cell notes-cell--project"
			>
				{content}
			</a>
		) : (
			<div key={project.name} className="notes-cell notes-cell--project">
				{content}
			</div>
		);
	              })}
                  </div>
			</div>
		</div>
	);
}

export default ComputerNotes;
