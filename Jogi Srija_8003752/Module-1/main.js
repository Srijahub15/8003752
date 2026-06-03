console.log("Welcome to the Community Portal");
window.onload = function () {
    alert("Page Fully Loaded");
    let savedEvent =
        localStorage.getItem("preferredEvent");
    if (savedEvent) {
        document.getElementById("eventType").value =
            savedEvent;
        showFee();
    }
};
function validatePhone() {
    let phone =
        document.getElementById("phone").value;
    if (phone.length != 10 || isNaN(phone)) {
        alert("Enter valid 10 digit phone number");
    }
}
function showFee() {
    let event =
        document.getElementById("eventType").value;
    let fee = "";
    let feedbackMessage = "";
    if (event == "Music") {
        fee = "₹200";
        feedbackMessage =
            "Music Event Feedback: Users enjoyed live performances and sound quality.";
    }
    else if (event == "Sports") {
        fee = "₹300";
        feedbackMessage =
            "Sports Event Feedback: Participants liked team activities and organization.";
    }
    else if (event == "Workshop") {
        fee = "₹150";
        feedbackMessage =
            "Workshop Feedback: Students found the technical sessions very informative.";
    }
    else if (event == "Food Festival") {
        fee = "₹250";
        feedbackMessage =
            "Food Festival Feedback: Visitors loved the variety of food stalls and taste.";
    }
    else if (event == "Dance Competition") {
        fee = "₹180";
        feedbackMessage =
            "Dance Competition Feedback: Audience enjoyed energetic performances.";
    }
    else if (event == "Art Exhibition") {
        fee = "₹220";
        feedbackMessage =
            "Art Exhibition Feedback: Creative artworks received excellent appreciation.";
    }
    document.getElementById("eventFee").innerHTML =
        "Selected Event Fee: " + fee;
    document.getElementById("eventFeedbackTitle").innerHTML =
        "Feedback for " + event;
    document.getElementById("eventFeedbackMessage").innerHTML =
        feedbackMessage;
    localStorage.setItem("preferredEvent", event);
}
function submitForm() {
    document.getElementById("result").innerHTML =
        "Registration Successful!";
    alert("Thank you for registering!");
}
function enlargeImage(img) {
    img.style.width = "350px";
    img.style.height = "220px";
}
function videoReady() {
   document.getElementById("videoMessage").innerHTML =
        "Video loaded successfully";
}
function changeVideo() {
    let selectedVideo =
        document.getElementById("videoSelect").value;
    document.getElementById("youtubeVideo").src =
        selectedVideo;
    videoReady();
}
function findLocation() {
   if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function (position) {
                document.getElementById("location").innerHTML =
                    "Latitude: " +
                    position.coords.latitude +
                    "<br>Longitude: " +
                    position.coords.longitude;
            },
            function (error) {
                if (error.code == error.PERMISSION_DENIED) {
                    alert("Permission Denied");
                }
                else if (error.code == error.TIMEOUT) {
                    alert("Location request timed out");
                }
                else {
                    alert("Error getting location");
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 5000
            }
        );
    }
    else {
        alert("Geolocation not supported");
    }
}
function clearPreferences() {
    localStorage.clear();
    sessionStorage.clear();
    alert("Preferences Cleared");
}
function countCharacters() {
    let text =
        document.getElementById("feedback").value;
    document.getElementById("charCount").innerHTML =
        "Characters: " + text.length;
}
window.onbeforeunload = function () {
    return "Your form is not submitted!";
};
const eventName = "Music Festival";
const eventDate = "25 June 2026";
let seats = 50;
console.log(`
Event: ${eventName}
Date: ${eventDate}
Available Seats: ${seats}
`);
function registerSeat() {
    if (seats > 0) {
        seats--;
        console.log(`Seats Left: ${seats}`);
    }
    else {
        console.log("No Seats Available");
    }
}
const events = [
    {
        name: "Music Fest",
        seats: 20,
        status: "upcoming",
        category: "Music"
    },
    {
        name: "Dance Show",
        seats: 0,
        status: "full",
        category: "Dance"
    },
    {
        name: "Workshop",
        seats: 15,
        status: "upcoming",
        category: "Education"
    }
];
events.forEach(event => {
    if (event.status === "upcoming" &&
        event.seats > 0) {
        console.log(`${event.name} Available`);
    }
    else {
        console.log(`${event.name} Not Available`);
    }
});
function register(eventName) {
    try {
        let event =
            events.find(e => e.name === eventName);
        if (!event) {
            throw "Event Not Found";
        }
        if (event.seats <= 0) {
            throw "No Seats Available";
        }
        event.seats--;
        console.log("Registration Successful");
    }
    catch (error) {
        console.log(error);
    }
}
function addEvent(name, category) {
    console.log(`${name} added in ${category}`);
}
function registerUser(userName) {
    console.log(`${userName} Registered Successfully`);
}
function filterEventsByCategory(events, category) {
    return events.filter(event =>
        event.category === category
    );
}
function registrationCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}
const musicCounter =
    registrationCounter();
console.log(musicCounter());
console.log(musicCounter());
function searchEvents(callback) {
    callback();
}
searchEvents(() => {
    console.log("Searching Events...");
});
class Event {
    constructor(name, seats) {
        this.name = name;
        this.seats = seats;
    }
}
Event.prototype.checkAvailability =
    function () {
        if (this.seats > 0) {
            console.log(
                `${this.name} Seats Available`
            );
        }
        else {
            console.log(`${this.name} Full`);
        }
    };
const event1 =
    new Event("Music Fest", 25);
event1.checkAvailability();
console.log(Object.entries(event1));
let communityEvents = [];
communityEvents.push("Music Festival");
communityEvents.push("Workshop");
communityEvents.push("Music Night");
console.log(communityEvents);
let musicEvents =
    communityEvents.filter(event =>
        event.includes("Music")
    );
console.log(musicEvents);
let formattedEvents =
    communityEvents.map(event =>
        `Workshop on ${event}`
    );
console.log(formattedEvents);
const eventContainer =
    document.querySelector("#events");
function createEventCard(eventName) {
    let card =
        document.createElement("div");
    card.className = "eventCard";
    card.innerHTML = `
        <h3>${eventName}</h3>
        <button onclick="registerEvent(this)">
            Register
        </button>
    `;
    eventContainer.appendChild(card);
}
createEventCard("Music Festival");
function registerEvent(button) {
    button.innerHTML = "Registered";
}
function cancelEvent(button) {
    button.innerHTML = "Cancelled";
}
let registerBtn =
    document.getElementById("registerBtn");
if (registerBtn) {
    registerBtn.onclick = function () {
        alert("Registered Successfully");
    };
}
let eventType =
    document.getElementById("eventType");
if (eventType) {
    eventType.onchange = function () {
        console.log("Category Changed");
    };
}
document.addEventListener(
    "keydown",
    function (event) {
        console.log("Key Pressed:", event.key);
    }
);
fetch("https://jsonplaceholder.typicode.com/posts")
.then(response => response.json())
.then(data => {
    console.log(data);
})
.catch(error => {
    console.log(error);
});
async function fetchEvents() {
    try {
        let loading =
           document.getElementById("loading");
        if (loading) {
            loading.style.display =
                "block";
        }
        let response =
            await fetch(
                "https://jsonplaceholder.typicode.com/posts"
            );
        let data =
            await response.json();
        console.log(data);
    }
    catch (error) {
        console.log(error);
    }
    finally {
        let loading =
            document.getElementById("loading");
        if (loading) {
            loading.style.display =
                "none";
        }
    }
}
fetchEvents();
const displayEvent = (
    name = "Unknown Event",
    date = "No Date"
) => {
    console.log(`${name} on ${date}`);
};
displayEvent("Music Fest", "20 June");
const eventDetails = {
    eventTitle: "Workshop",
    eventDay: "25 June",
    location: "Hyderabad"
};
const {
    eventTitle,
    eventDay
} = eventDetails;
console.log(eventTitle);
console.log(eventDay);
const copiedEvents = [
    ...communityEvents
];
console.log(copiedEvents);
let registrationForm =
    document.getElementById("registrationForm");
if (registrationForm) {
    registrationForm.addEventListener(
        "submit",
        function (event) {
            event.preventDefault();
            let form = event.target;
            let name =
                form.elements["name"].value;
            let email =
                form.elements["email"].value;
            if (name === "") {
                alert("Name Required");
                return;
            }
            if (email === "") {
                alert("Email Required");
                return;
            }
            alert("Form Submitted Successfully");
        }
    );
}
function sendRegistration() {
    let userData = {
        name: "Prabhavathi",
        event: "Music Festival"
    };
    setTimeout(() => {
        fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body:
                    JSON.stringify(userData)
            }
        )
        .then(response => response.json())
        .then(data => {
            console.log(data);
            alert("Registration Successful");
        })
        .catch(error => {
            alert("Registration Failed");
        });
    }, 2000);
}
function debugRegistration() {
    console.log(
        "Form Submission Started"
    );
    let payload = {
        user: "Prabhavathi",
        event: "Workshop"
    };
    console.log(payload);
    debugger;
    fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",
            body:
                JSON.stringify(payload),
            headers: {
                "Content-Type":
                    "application/json"
            }
        }
    )
    .then(response => response.json())
    .then(data => {
        console.log("Success", data);
    });
}
if (typeof $ !== "undefined") {
    $(document).ready(function () {
        $("#registerBtn").click(function () {
            alert("Registered Using jQuery");
        });
        $(".eventCard").fadeIn(2000);
        $(".eventCard").fadeOut(2000);
    });
}
else {
    console.log("jQuery Not Loaded");
}