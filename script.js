// this code is jQuery used to make the tabs on the page function - it is written for you and is just used for styling the page and making it easier to view the content
$( function() {
    $( ".tabs" ).tabs();
 });


// ---------------------------------------------------------
// WebSockets
// ---------------------------------------------------------
// before this module, we used Ajax to communicate between the client and server, making a request, getting a response, then handling it. That type of communication doesn't work for all situations though
// with websockets, we can keep a line of communication open with the server, and get responses in real time, as well as send requests and messages as needed. 
// we'll practice with the websocket echo server used in the book, but there are other technologies out there that use websockets for sommunications, like Firebase (one of Google's databse services), so understanding how they work can be helpful

// let's write some of the methods for the websocket below, including one to handle reading in a message from the user that we'll send to the echo server
// the activity is under the last tab in the first section on the page: "WebSocket Echo Chat Example"

// ***** PLEASE NOTE THAT THE LINK TO THE ECHO SERVER IS DIFFERENT THAN THE ONE SHOWN IN THE VIDEO - THE CODE WILL WORK IN THE SAME WAY, THOUGH *****

// create the websocket and try to connect
// TO DO
let websocket = new WebSocket("wss://ws.postman-echo.com/raw");
// let's display a message in the chat window that lets the user know that they're connected to the server

// TO DO
websocket.onopen = function(){
	displayResponse("Connected");
};

// let's also display a message in the chat window that lets the user know when we are. disconnected from the server
// TO DO
websocket.onclose = function(){
	displayResponse("Disconnected");
};

// handle displaying the message sent back from the server to the page
// TO DO
websocket.onmessage = function(e){
	displayResponse(e.data);
};

// function to be called on button click -  should take the user text and send it to the server, and should display the message sent by the user to the screen and prepare the input for the next piece of text. We'll also want to validate the input to at least make sure it isn't blank before sending
function sendChat(e){
	//prevent default form submission
	e.preventDefault();

	//get the input for the user's message
	let msgInput = document.getElementById("echoMsg");
	
	// get the error message span
	let errorSpan = document.querySelector("#websocketExample .message");
	
	//clear out any previous output and error displays before new validation/output
	msgInput.classList.remove("errorInput");
	errorSpan.classList.remove("error");
	
	// ensure that the input isn't blank
	if(msgInput.value === ""){
		// show the error message and add error style to input when it is left blank on submission
		msgInput.classList.add("errorInput");
		errorSpan.classList.add("error");
	}else{
		//send the user's message to the server
		// TO DO
	websocket.send(msgInput.value);
		
		//display the user's message in the left side of the screen
		// TO DO
	displayMessage(msgInput.value);
		
		//prep the form for the next input
		msgInput.value = "";
	}
}

//format and display the response text from the server
function displayResponse(message) {
	 let para = document.createElement("p");
	 para.innerHTML = message;
	 document.getElementById("output").appendChild(para);
}

//format and display the user's messages to the server in the chat window
function displayMessage(message) {
	 let para = document.createElement("p");
	 para.innerHTML = message;
	 document.getElementById("input").appendChild(para);
}



// ---------------------------------------------------------
// async/await
// ---------------------------------------------------------
// Our first coding activity introduced you to the concept of Promises in JavaScript, as well as using Fetch to make HTTP requests. In this activity we'll learn a different syntax for working with Promises using the async and await keywords
// we can re-write a previous call to the open weather API to use Fetch and async/await
// refer to the code from Module 2's JSON, Ajax, & APIs coding activity to remind yourself of how we wrote that call with Ajax

// our function should be called on button click (after getting the location of the user from the browser), it should make the call to the API to get the weather data, once it is returned it should display the current weather right below the button on the page

async function getWeather(lat, long){
	// the section where we'll display output
	let weatherSection = document.getElementById("weather");

		// our API endpoint built using geolocation and the API key
		let apiKey = "b326988a61msha71cf161743496fp125f9fjsnde887a029826";
		let endpoint = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&units=imperial&appid=${apiKey}`;


	
		// add the await here, and assign the response (a Promise object) to a variable
		// TO DO
const data = null;

const xhr = new XMLHttpRequest();
xhr.withCredentials = true;

xhr.addEventListener('readystatechange', function () {
	if (this.readyState === this.DONE) {
		console.log(this.responseText);
	}
});

xhr.open('GET', 'https://open-weather13.p.rapidapi.com/city/latlon/30.438/-89.1028');
xhr.setRequestHeader('X-RapidAPI-Key', 'b326988a61msha71cf161743496fp125f9fjsnde887a029826');
xhr.setRequestHeader('X-RapidAPI-Host', 'open-weather13.p.rapidapi.com');

xhr.send(data);
		// Convert the response Promise object to json and display it to the page, or handle any errors as necessary
		// TO DO
	let response = await object.json()
	.then(response => {
		displayWeather(response.weatherSection);
	})
	.catch(error =>{
		console.error(error);
		//Remove the hidden class from the weather section
		weatherSection.classList.remove("hidden");
		//add the class to make it display
		weatherSection.classList.add("display");
		//add error message to the page
		weatherSection.innerHTML = "There was an error fetching the weather for your location. Please check your enpoint and try again.";
	})
}

// this function will display the reutrned data from the API to the page
function displayWeather(weather, section){
	// an empty string for building output
	let output = "";
	
	//clear out any previous output
	section.innerHTML = "";
	
	// these are some of the variables we'll need for the API call and displaying the returned data
	let imgUrlStart = "http://openweathermap.org/img/wn/";
	let imgUrlEnd = "@2x.png";

	// // used to calculate the actual date from the milliseconds given as date/time by the API
	let ms = weather.dt * 1000;
	let date = new Date(ms);

	ms = weather.sys.sunrise * 1000;
	let rise = new Date(ms);

	ms = weather.sys.sunset * 1000;
	let set = new Date(ms);
	
	// to build the url for the weather icon/image
	let iconCode = weather.weather[0].icon;
	let iconUrl = `${imgUrlStart}${iconCode}${imgUrlEnd}`;
	
// append to the output string
	output += `<h4>Today's Weather for ${weather.name}</h4>
						<img src="${iconUrl}" alt="${weather.weather[0].main}">
						<dl>
							<dt>Current Conditions:</dt>
							<dd>${weather.weather[0].description}</dd>
							<dt>Current Temp:</dt>
							<dd>${Math.round(weather.main.temp)}&deg;</dd>
							<dt>Today's High:</dt>
							<dd>${Math.round(weather.main.temp_max)}&deg;</dd>
							<dt>Today's Low:</dt>
							<dd>${Math.round(weather.main.temp_min)}&deg;</dd>
							<dt>Sunrise:</dt>
							<dd>${new Intl.DateTimeFormat('en-US', { dateStyle: 'short', timeStyle: 'medium' }).format(rise)}</dd>
							<dt>Sunset:</dt>
							<dd>${new Intl.DateTimeFormat('en-US', { dateStyle: 'short', timeStyle: 'medium' }).format(set)}</dd>
						</dl>`;
	
	// remove the class from the section that has been keeping it hidden on the page
	section.classList.remove("hidden");
	// add the class to make it display
	section.classList.add("display");
	// add the output string to that section to display our weather data from the API
	section.innerHTML += output;
}


// this function will get the user's geolocation on button click, and once it has that, it will call the function with the call to the API
// If it is unable to get the geolocation info, an error message will be displayed and the API will not be called
function getLocation(e){
	// preventDefault form submission
	e.preventDefault();

	//get user's geolocation to use to return weather for that location

	//user will have to agree to allow this access, may need to use Firefox
	if(!navigator.geolocation) {
		document.getElementById("weather").textContent = 'Geolocation is not supported by your browser';
	} else {
		navigator.geolocation.getCurrentPosition(success);
		function success(location){
			getWeather(location.coords.latitude, location.coords.longitude);
		}
	}
}


// ---------------------------------------------------------
// Event Listeners
// ---------------------------------------------------------
document.getElementById("mySubmit").addEventListener("click", sendChat);

document.getElementById("viewWeather").addEventListener("click", getLocation);