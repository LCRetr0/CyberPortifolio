import { useEffect, useState } from "react";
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

	return (
		<div className="pop-up-screen-lock" onClick={onClose}>
			<div
				className="pop-up-container"
				onClick={(e) => e.stopPropagation()}
			>
				<div className="pop-up-body">
					<div className="pop-up-topbar">
						<div className="pop-up-title">{title}</div>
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
