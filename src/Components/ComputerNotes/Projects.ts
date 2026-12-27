export type ProjectItem = {
	name: string;
	badgeSrc: string;
	repoUrl?: string;
	url?: string;
	description?: string;
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
	{
		name: "HitBox",
		badgeSrc:
			"https://img.shields.io/badge/php-%23777BB4.svg?style=for-the-badge&logo=php&logoColor=white",
		repoUrl: "https://github.com/LCRetr0/HitBox",
		description: "Game Blog",
	},
	{
		name: "PrataImports ",
		badgeSrc:
			"https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E",
		repoUrl: "https://github.com/LCRetr0/Prata-Imports",
		description: "E-commerce",
	},
	{
		name: "LibraryBoxTellers",
		badgeSrc:
			"https://img.shields.io/badge/java-%23ED8B00.svg?style=for-the-badge&logo=openjdk&logoColor=white",
		repoUrl: "https://github.com/LCRetr0/LibraryBoxTellers",
		description: "Rate Books",
	},
	{
		name: "GameDevPerguntas",
		badgeSrc:
			"https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E",
		repoUrl: "https://github.com/LCRetr0/GameDevPerguntas",
		description: "Dev Game",
	},
	
];
