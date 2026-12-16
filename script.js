//CODE START HERE
const randomNumber = getRandomInt();
console.log(randomNumber);

const radioInput = document.querySelector("#fav_color");
const radioOutput = document.querySelector("#radio-output");
const favoriteSection = radioInput.closest(".section");
const favoriteBackgrounds = {
	blue: "#e8f1ff",
	green: "#eaf6e8",
	pink: "#fff0f5",
	black: "#e9e7eb",
};
// This function displays the color selected 
const displayColor = (e) => {
	const color = e.target.value.toLowerCase();
	favoriteSection.style.setProperty(
		"--favorite-background",
		favoriteBackgrounds[color],
	);

	if (color === "blue") {
		radioOutput.textContent = "You picked blue 💙";
	} else if (color === "green") {
		radioOutput.textContent = "You picked green 💚";
	} else if (color === "pink") {
		radioOutput.textContent = "You picked pink 💕";
	} else if (color === "black") {
		radioOutput.textContent = "You picked black 🖤";
	}
};

radioInput.addEventListener("change", displayColor);

const numInput = document.querySelector("#num-input");
const numOutput = document.querySelector("#num-output");


const checkNumber = (e) => {
	e.target.select();
	const value = e.target.valueAsNumber;

	if (Number.isNaN(value)) {
		numOutput.textContent = "";
	} else if (value < 1 || value > 100) {
		numOutput.textContent = "Please enter a number from 1 to 100";
	} else if (value < randomNumber) {
		numOutput.textContent = `Not ${value}, guess higher!`;
	} else if (value > randomNumber) {
		numOutput.textContent = `Not ${value}, guess lower!`;
	} else {
		numOutput.textContent = `Hurray! You got it! It's ${value}`;
	}
};

numInput.addEventListener("change", checkNumber);


const continentInput = document.querySelector("#text-input");
const continentAlert = document.querySelector("#sr-continent-alert");
const continentImages = {
	northamerica: document.querySelector("#north-america"),
	europe: document.querySelector("#europe"),
	asia: document.querySelector("#asia"),
	southamerica: document.querySelector("#south-america"),
	africa: document.querySelector("#africa"),
	australia: document.querySelector("#australia"),
	antarctica: document.querySelector("#antarctica"),
};

const displayContinent = (e) => {
	e.target.select();
	const input = e.target.value.trim().toLowerCase();
	if (!input) {
		continentAlert.textContent = "";
		return;
	}

	const normalizedInput = input.replace(/[\s-]+/g, "");
	const image = continentImages[normalizedInput];
	const continentNames = {
		northamerica: "North America",
		europe: "Europe",
		asia: "Asia",
		southamerica: "South America",
		africa: "Africa",
		australia: "Australia",
		antarctica: "Antarctica",
	};
	const name = continentNames[normalizedInput]
		|| input.replace(/(^|\s)\S/g, (letter) => letter.toUpperCase());

	if (!image) {
		continentAlert.textContent = `${name} is not a continent`;
		return;
	}

	if (!image.classList.contains("hidden")) {
		continentAlert.textContent = `${name} has already been selected`;
		return;
	}

	image.classList.remove("hidden");
	const count = Object.values(continentImages).filter(
		(continentImage) => !continentImage.classList.contains("hidden"),
	).length;
	continentAlert.textContent = `Yes! ${name} is a continent. ${count} out of 7`;
};
continentInput.addEventListener("change", displayContinent);
continentInput.addEventListener("keydown", (e) => {
	if (e.key === "Enter") {
		e.preventDefault();
		displayContinent(e);
	}
});

const colorInput = document.querySelector("#color");
const humanCheckbox = document.querySelector("#human");
const submitButton = document.querySelector("#submit");
const body = document.querySelector("body");
const backgroundAlert = document.querySelector("#sr-background-alert");
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
let selectedBackgroundColor = null;

themeToggle.addEventListener("click", () => {
	const isDarkMode = body.classList.toggle("dark-mode");
	themeToggle.setAttribute("aria-pressed", String(isDarkMode));
	themeToggle.setAttribute(
		"aria-label",
		isDarkMode ? "Turn off dark mode" : "Turn on dark mode",
	);
	themeIcon.src = isDarkMode ? "img/on.jpeg" : "img/off.jpg";

	if (isDarkMode) {
		body.style.removeProperty("background");
		body.style.removeProperty("color");
	} else if (selectedBackgroundColor) {
		body.style.background = selectedBackgroundColor;
		body.style.color = is_dark(selectedBackgroundColor) ? "white" : "black";
	}
});

//background
const changeBackground = (e) => {
	e.preventDefault();

	if (humanCheckbox.checked) {
		selectedBackgroundColor = colorInput.value;
		if (body.classList.contains("dark-mode")) {
			backgroundAlert.textContent =
				`Background color saved and will be used when dark mode is off`;
		} else {
			body.style.background = selectedBackgroundColor;
			body.style.color = is_dark(selectedBackgroundColor) ? "white" : "black";
			backgroundAlert.textContent = `Background color changed to ${selectedBackgroundColor}`;
		}
	} else {
		backgroundAlert.textContent =
			"Background color not changed. Please, select 'I'm not a robot'.";
	}
};

const backColorForm = document.querySelector("#back_color");
backColorForm.addEventListener("submit", changeBackground);





// getRandomInt() - gets a random number between 1 and 100
// is_dark(hex) - takes in a hex number (for example #123456) and returns true if it's dark and false if it's light.
