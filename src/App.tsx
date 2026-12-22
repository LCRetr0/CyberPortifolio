import "./styles/App.css";
import "./styles/index.css";
import { lazy, Suspense, useState } from "react";
import { DEFAULT_LANGUAGES } from "./Components/PopupFolder/languages";
import { ComputerNotesBorderBuilder } from "./Components/ComputerNotes/ComputerNotes";
import { DEFAULT_PROJECTS } from "./Components/ComputerNotes/Projects";
import { BootTerminal } from "./Components/Terminal/BootTerminal";

const PopUp = lazy(() => import("./Components/PopupFolder/PopUpFolder"));
const ComputerNotes = lazy(() => import("./Components/ComputerNotes/ComputerNotes"));
const BioNotebookModal = lazy(() =>
	import("./Components/BioNotebookModal/BioNotebookModal").then((m) => ({
		default: m.BioNotebookModal,
	}))
);
const OPERATOR_STORAGE_KEY = "lcretr0_operator_name";


function getSavedOperatorName(): string | null {
	try {
		return localStorage.getItem(OPERATOR_STORAGE_KEY);
	} catch {
		return null;
	}
}
export function App() {

 {/*Here i put the constants*/}
const [isScreenTurnedOn, setIsScreenTurnedOn] = useState(true);
const [isFolderOpen, setIsFolderOpen] = useState(false);
const [isNotesOpen, setIsNotesOpen] = useState(false);
const [isBuildingNotes, setIsBuildingNotes] = useState(false);
const [isNotebookOpen, setIsNotebookOpen] = useState(false);

//Terminal States
const [savedName, setSavedName] = useState<string | null>(() => getSavedOperatorName());
	const [activeUser, setActiveUser] = useState<string | null>(null);
	const [isBooting, setIsBooting] = useState(true);



{/*Here i put the functions*/}
  const handleToggleScreen = () => {
		setIsScreenTurnedOn((prev) => {
			const next = !prev;
			if (!next) {
				setIsBooting(true);
				setIsFolderOpen(false);
				setIsNotesOpen(false);
				setIsBuildingNotes(false);
        setIsNotebookOpen(false);
			}
			return next;
		});
	};

const handleBootComplete = (name: string) => {
		setActiveUser(name);
		setSavedName(name);
		setIsBooting(false);
	};

 const handleOpenFolder = () => {
  	setIsNotesOpen(false);
    setIsFolderOpen(true);
  };

  const handleCloseFolder = () => {
    setIsFolderOpen(false);
  };
  
const handleOpenNotes = () => {
		setIsNotesOpen(false);
		setIsBuildingNotes(true);
	};

	const handleFinishBuildingNotes = () => {
		setIsBuildingNotes(false);
		setIsNotesOpen(true);
	};

	const handleCloseNotes = () => {
		setIsBuildingNotes(false);
		setIsNotesOpen(false);
	};
  return (
     <div className="main" id="computer-main">
      <div style={{ width: "100vw", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
			{/* This is my div of the screen, i'll be comment the all code for help u, ok?*/}
      {!isScreenTurnedOn ? (
       <div className="Screen-container">
       <div className="Screen-bg"/>
       {isBooting ? (
							<BootTerminal
								storageKey={OPERATOR_STORAGE_KEY}
								initialUserName={savedName}
								onComplete={handleBootComplete}
							/>
						) : (
							<>
								{activeUser && (
	                   <button
		               type="button"
	               	className="User-switch-icon"
	               	onClick={() => setIsBooting(true)}
	                 	title={`OPERATOR: ${activeUser} — Trocar usuário`}
	                aria-label="Trocar usuário">
	               	<img
			            src="/Icons/User.png"
			             alt="Trocar usuário"
			             className="Icon"/>
		<span className="Icon-Label">{activeUser}</span>
	</button>

 
)}

          <div className="Computer-screen-icons">

            <div className="Icon-Container">
              <a href="https://github.com/LCRetr0/" target="_blank" rel="noopener noreferrer">
                    <img src="/Icons/GitCyber.png" alt="GitHub Icon" className="Icon" />
                  </a>
                  <span className="Icon-Label">GitHub</span>
            </div>

            <div className="Icon-Container">
             <a href="https://www.linkedin.com/in/lucas-silva-cerqueira-0b6b55268" target="_blank" rel="noopener noreferrer">
                    <img src="/Icons/linkedinCyber.png" alt="LinkedIn Icon"className="Icon"/>
                  </a>
                  <span className="Icon-Label">Linkedin</span>
            </div>

            <div className="Icon-Container">  
                <a href="https://instagram.com/lcretr0" target="_blank" rel="noopener noreferrer">
                    <img src="/Icons/InstaCyber.png" alt="Instagram Icon" className="Icon" />
                  </a>
                  <span className="Icon-Label">Instagram</span>
              </div>
          </div>
 
          <div className="Icon-Y-Container">
              <div onClick={handleOpenFolder} style={{ cursor: "pointer" }}>
                <img src="/Icons/FolderCyber.png" alt="Folder Icon" className="Icon" />
                <span className="Icon-Label">Folder</span>
              </div>

              <div onClick={handleOpenNotes} style={{ cursor: "pointer" }}>
								<img
									src="/Icons/ComputerNoteCyber.png"
									alt="Computer Icon"
									className="Icon"
									decoding="async"
                                    fetchPriority="high"
								/>
								<span className="Icon-Label">ComputerNote</span>
							</div>
              
            </div>

            {isFolderOpen && (
              <Suspense fallback={null}>
              <PopUp title="Languagens & Tools" onClose={handleCloseFolder} timeToFill={10} maxDots={10} languages={DEFAULT_LANGUAGES} />
            </Suspense>
            )}
 
            {isBuildingNotes && (
							<ComputerNotesBorderBuilder
								durationMs={10_000}
								onComplete={handleFinishBuildingNotes}
								onCancel={handleCloseNotes}
							/>
						)}

						{isNotesOpen && (
              <Suspense fallback={null}>
							<ComputerNotes
								title="ComputerNotes"
								onClose={handleCloseNotes}
								projects={DEFAULT_PROJECTS}
                
							/></Suspense>
						)}

            <button
	          type="button"
	           className="Notebook-icon"
	onClick={() => setIsNotebookOpen(true)}
	title="Biografia & Experiência"
	aria-label="Abrir caderno de biografia e experiência"
>
	<img src="/Icons/Notebookcyber.png" alt="Caderno" className="Icon" />
	<span className="Icon-Label">Notebook</span>
</button>

<Suspense fallback={null}><BioNotebookModal
	isOpen={isNotebookOpen}
	onClose={() => setIsNotebookOpen(false)}
/></Suspense>

							</>
						)}



       </div>):(<div className="computer-screen screen-off-effect" />)}



        <button type="button" className={`Button ${!isScreenTurnedOn ? "button-screen-off" : ""}`} onClick={handleToggleScreen}>
          {isScreenTurnedOn}
        </button>
 
   
        </div>
{/*Close the main*/}
    </div> 
  );
}

export default App;
