import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import "./PopUp.css";
import { DEFAULT_LANGUAGES, type BadgeItem } from "./languages";

type PopUpProps = {
	onClose: () => void;
	title?: string;
	timeToFill?: number;
	maxDots?: number;
	languages?: BadgeItem[];
};

function PopUp({
	title = "Languagens & Tools",
	timeToFill = 10,
	maxDots = 10,
	onClose,
	languages = DEFAULT_LANGUAGES,
}: PopUpProps) {
	const [dots, setDots] = useState(0);
	const isLoaded = dots >= maxDots;

	const screenRef = useRef<HTMLDivElement | null>(null);
	const containerRef = useRef<HTMLDivElement | null>(null);

	// Container movement Initialization
	const [offset, setOffset] = useState({ x: 0, y: 0 });
	const dragRef = useRef<{
		active: boolean;
		startClientX: number;
		startClientY: number;
		originX: number;
		originY: number;
	} | null>(null);

	useEffect(() => {
		const stepMs = (timeToFill / maxDots) * 1000;

		const intervalId = setInterval(() => {
			setDots((prev) => {
				if (prev >= maxDots) {
					clearInterval(intervalId);
					return prev;
				}
				return prev + 1;
			});
		}, stepMs);

		return () => clearInterval(intervalId);
	}, [timeToFill, maxDots]);

	const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
		if ((e.target as HTMLElement).closest("button")) return;

		e.currentTarget.setPointerCapture(e.pointerId);

		dragRef.current = {
			active: true,
			startClientX: e.clientX,
			startClientY: e.clientY,
			originX: offset.x,
			originY: offset.y,
		};
	};

	const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
		const drag = dragRef.current;
		const screenEl = screenRef.current;
		const containerEl = containerRef.current;
		if (!drag?.active || !screenEl || !containerEl) return;

		const screenRect = screenEl.getBoundingClientRect();
		const boxRect = containerEl.getBoundingClientRect();

		const nextX = drag.originX + (e.clientX - drag.startClientX);
		const nextY = drag.originY + (e.clientY - drag.startClientY);

		//Center Limit
		const limitX = Math.max(0, (screenRect.width - boxRect.width) / 2);
		const limitY = Math.max(0, (screenRect.height - boxRect.height) / 2);

		setOffset({
			x: Math.min(Math.max(nextX, -limitX), limitX),
			y: Math.min(Math.max(nextY, -limitY), limitY),
		});
	};

	const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
		if (dragRef.current) {
			dragRef.current.active = false;
		}
		if (e.currentTarget.hasPointerCapture(e.pointerId)) {
			e.currentTarget.releasePointerCapture(e.pointerId);
		}
	};

	return (
		<div ref={screenRef} className="pop-up-screen-lock" onClick={onClose}>
			<div
				ref={containerRef}
				className="pop-up-container"
				style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
				onClick={(e) => e.stopPropagation()}
			>
				<div className="pop-up-body">
					<div
						className="pop-up-topbar"
						onPointerDown={handlePointerDown}
						onPointerMove={handlePointerMove}
						onPointerUp={handlePointerUp}
						onPointerCancel={handlePointerUp}
					>
						<div className="pop-up-title">{title}</div>
						<button
							type="button"
							className="pop-up-close-icon"
							onClick={onClose}
							aria-label="Fechar janela"
						>
							<img
								src="icons/Exit.png"
								alt="Fechar"
								className="app-interface-top-bar-close-icon"
							/>
						</button>
					</div>

					<div className="pop-up-content">
						{!isLoaded ? (
							<>
								The app is launching... Please wait.
								<div className="loading-container">
									{Array.from({ length: dots }).map((_, index) => (
										<div key={index} className="loading" />
									))}
								</div>
								<button
									type="button"
									className="pop-up-button-container"
									onClick={onClose}
								>
									Cancel
								</button>
							</>
						) : (
							<div className="languages-loaded">
								<p>Languages & tools loaded:</p>
								<div className="badges-grid">
									{languages.map((item) => (
										<img
											key={item.name}
											src={item.src}
											alt={item.name}
											loading="lazy"
											className="tech-badge"
										/>
									))}
								</div>
								<button
									type="button"
									className="pop-up-button-container"
									onClick={onClose}
								>
									Close
								</button>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}

export default PopUp;
