import { useEffect, useRef, useState } from "react";
import "./BootTerminal.css";
import { playEnterBeep, playKeyTick } from "./TerminalSound";

type BootLine = {
	text: string;
	delayAfterMs?: number;
	tone?: "normal" | "muted" | "accent" | "ok";
};

const BOOT_SEQUENCE: BootLine[] = [
	{ text: "[  0.004] DEDSEC_CRT BIOS v2.04 - HELLO WORLD ;)...", delayAfterMs: 260, tone: "muted" },
	{ text: "[  0.118] LOADING KERNEL MODULES [NET_TAP, CRYPTO_SHIM]...", delayAfterMs: 320, tone: "muted" },
	{ text: "[  0.402] BYPASSING TELEMETRY HANDSHAKE ............[OK]", delayAfterMs: 420, tone: "ok" },
	{ text: "CONNECTING TO LOCAL NODE // LCRetr0_OS", delayAfterMs: 500, tone: "accent" },
	{ text: "AUTHENTICATION REQUIRED.", delayAfterMs: 250, tone: "normal" },
];

type BootTerminalProps = {
	storageKey?: string;
	initialUserName?: string | null;
	onComplete: (userName: string) => void;
};

export function BootTerminal({
	storageKey = "lcretr0_operator_name",
	initialUserName = null,
	onComplete,
}: BootTerminalProps) {
	const [completedLines, setCompletedLines] = useState<BootLine[]>([]);
	const [currentTyped, setCurrentTyped] = useState("");
	const [isBootFinished, setIsBootFinished] = useState(false);
	const [userName, setUserName] = useState(initialUserName ?? "");
	const [errorMsg, setErrorMsg] = useState("");

	const inputRef = useRef<HTMLInputElement | null>(null);
	const skippedRef = useRef(false);

	useEffect(() => {
		let cancelled = false;

		const sleep = (ms: number) =>
			new Promise<void>((resolve) => {
				window.setTimeout(resolve, ms);
			});

		const runSequence = async () => {
			for (const line of BOOT_SEQUENCE) {
				if (cancelled || skippedRef.current) return;

				setCurrentTyped("");
				for (let i = 1; i <= line.text.length; i++) {
					if (cancelled || skippedRef.current) return;
					const char = line.text[i - 1];
					setCurrentTyped(line.text.slice(0, i));
					playKeyTick(char === " ");
					// Pequena variação natural tipo terminal CRT
					const charDelay = char === " " ? 8 : 18;
					await sleep(charDelay);
				}

				if (cancelled || skippedRef.current) return;
				setCompletedLines((prev) => [...prev, line]);
				setCurrentTyped("");
				await sleep(line.delayAfterMs ?? 200);
			}

			if (!cancelled) {
				setIsBootFinished(true);
			}
		};

		runSequence();

		return () => {
			cancelled = true;
		};
	}, []);

	useEffect(() => {
		if (isBootFinished) {
			inputRef.current?.focus();
		}
	}, [isBootFinished]);

	const handleSkipBoot = () => {
		skippedRef.current = true;
		setCompletedLines(BOOT_SEQUENCE);
		setCurrentTyped("");
		setIsBootFinished(true);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const cleaned = userName.trim();
		playEnterBeep();
		if (cleaned.length < 2) {
			setErrorMsg("Digite pelo menos 2 caracteres para identificar o operador.");
			return;
		}

		try {
			localStorage.setItem(storageKey, cleaned);
		} catch {
			setErrorMsg("Erro ao salvar o nome do operador. Verifique as permissões do navegador.");
			return;
		}

		onComplete(cleaned);
	};

	const handleUseSaved = () => {
		if (!initialUserName) return;
		playEnterBeep();
		onComplete(initialUserName);
	};

	return (
		<div className="BootTerminal" onClick={() => inputRef.current?.focus()}>
			<div className="BootTerminal-header">
				{!isBootFinished && (
					<button
						type="button"
						className="BootTerminal-skip"
						onClick={(e) => {
							e.stopPropagation();
							handleSkipBoot();
						}}
					>
						[SKIP]
					</button>
				)}
			</div>

			<div className="BootTerminal-body">
				{completedLines.map((line, idx) => (
					<div key={idx} className={`BootLine tone-${line.tone ?? "normal"}`}>
						{line.text}
					</div>
				))}

				{!isBootFinished && (
					<div className="BootLine tone-accent">
						{currentTyped}
						<span className="BootCursor">█</span>
					</div>
				)}

				{isBootFinished && (
					<form className="BootPrompt" onSubmit={handleSubmit}>
						<div className="BootPrompt-line" onClick={() => inputRef.current?.focus()}>
							<label htmlFor="operator-input" className="BootPrompt-label">
								root@Dog:~# identify_user{">"}
							</label>
							<span className="BootPrompt-value">{userName}</span>
							<span className="BootCursor">█</span>

							<input
								ref={inputRef}
								id="operator-input"
								type="text"
								value={userName}
								onChange={(e) => {
									setUserName(e.target.value);
									playKeyTick(e.target.value.endsWith(" "));
									if (errorMsg) setErrorMsg("");
								}}
								maxLength={28}
								autoComplete="off"
								className="BootPrompt-hiddenInput"
							/>
						</div>

						{initialUserName && (
							<button
								type="button"
								className="BootPrompt-saved"
								onClick={handleUseSaved}
							>
								[continuar como {initialUserName}]
							</button>
						)}

						{errorMsg && <p className="BootPrompt-error">{errorMsg}</p>}
					</form>
				)}
			</div>
		</div>
	);
}

export default BootTerminal;
