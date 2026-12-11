//CODE START HERE
const randomNumber = getRandomInt();
console.log(randomNumber);

const radioInput = document.querySelector("#fav_color");
const radioOutput = document.querySelector("#radio-output");
// This function displays the color selected 
const displayColor = (e) => {
	const color = e.target.value.toLowerCase();

	if (color === "blue") {
		radioOutput.innerHTML = "You picked blue 💙";
	} else if (color === "green") {
		radioOutput.innerHTML = "You picked green 💚";
	} else if (color === "pink") {
		radioOutput.innerHTML = "You picked pink 💕";
	} else if (color === "black") {
		radioOutput.innerHTML = "You picked black 🖤";
	}
};

radioInput.addEventListener("change", displayColor);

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
	const input = e.target.value.trim().toLowerCase();
	if (!input) {
		continentAlert.textContent = "";
		return;
	}

	const name = input[0].toUpperCase() + input.slice(1);
	const image = continentImages[input.replace(/\s+/g, "")];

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

const colorInput = document.querySelector("#color");
const humanCheckbox = document.querySelector("#human");
const submitButton = document.querySelector("#submit");
const body = document.querySelector("body");
const backgroundAlert = document.querySelector("#sr-background-alert");

const changeBackground = (e) => {
	e.preventDefault();

	if (humanCheckbox.checked) {
		body.style.background = colorInput.value;
		backgroundAlert.textContent = `Background color changed to ${colorInput.value}`;
	} else {
		backgroundAlert.textContent =
			"Background color not changed. Please, select 'I'm not a robot'.";
	}
};

submitButton.addEventListener("click", changeBackground);


// getRandomInt() - gets a random number between 1 and 100
// is_dark(hex) - takes in a hex number (for example #123456) and returns true if it's dark and false if it's light.
