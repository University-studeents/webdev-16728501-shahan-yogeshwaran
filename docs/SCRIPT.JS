
// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// OPEN AND CLOSE MENU

function closeMenu() {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// CLOSE MENU WHEN A LINK IS CLICKED

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", closeMenu);

});

// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {

    if (!event.target.closest("nav")) {
        closeMenu();
    }

});

// CLOSE MENU USING ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" &&
        navLinks.classList.contains("active")) {

        closeMenu();
        menuToggle.focus();

    }

});

// RESET MENU ON DESKTOP

window.addEventListener("resize", function () {

    if (window.innerWidth > 1000) {
        closeMenu();
    }

});


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".service, .event, .news-card, " +
    ".contact-details, .contact-message"
);

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    const revealObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

        element.addEventListener("focusin", function () {
            element.classList.add("visible");
        });

    });

}

// INTERACTIVE 3D HERO BUILDING

const heroContainer = document.querySelector(".hero-image");

const heroBuilding = document.querySelector(".hero-image img");

if (heroContainer && heroBuilding) {

    heroContainer.addEventListener("pointermove", function (event) {

        if (
            event.pointerType === "touch" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const rect = heroContainer.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -20;
        const rotateY = ((x / rect.width) - 0.5) * 20;

        heroBuilding.style.transform =
            `rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             scale(1.03)`;

    });

    heroContainer.addEventListener("pointerleave", function () {

        heroBuilding.style.transform =
            "rotateX(0deg) rotateY(0deg) scale(1)";

    });

}


// SERVICE DIRECTORY

const serviceSearch = document.getElementById("service-search");

const filterButtons = document.querySelectorAll(".filter-button");

const serviceItems = document.querySelectorAll(".service-item");

const serviceResults = document.getElementById("service-results");

const noServices = document.getElementById("no-services");

const resetServices = document.getElementById("reset-services");


// CHECK SERVICE DIRECTORY PAGE

if (serviceSearch && serviceResults && noServices && resetServices) {

    let selectedCategory = "all";


    // FILTER SERVICES

    function filterServices() {

        const searchText = serviceSearch.value.toLowerCase().trim();

        let visibleServices = 0;

        serviceItems.forEach(function (service) {

            const serviceCategory = service.dataset.category;

            const serviceText = service.textContent.toLowerCase();

            const categoryMatch =
                selectedCategory === "all" ||
                serviceCategory === selectedCategory;

            const searchMatch =
                serviceText.includes(searchText);

            if (categoryMatch && searchMatch) {

                service.hidden = false;

                visibleServices++;

            } else {

                service.hidden = true;

            }

        });


        // UPDATE SERVICE RESULTS

        if (visibleServices === 1) {

            serviceResults.textContent = "Showing 1 service";

        } else {

            serviceResults.textContent =
                "Showing " + visibleServices + " services";

        }


        // DISPLAY NO RESULTS MESSAGE

        if (visibleServices === 0) {

            noServices.hidden = false;

        } else {

            noServices.hidden = true;

        }

    }


    // SERVICE SEARCH

    serviceSearch.addEventListener("input", filterServices);


    // SERVICE CATEGORY BUTTONS

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");

            selectedCategory = button.dataset.category;

            filterServices();

        });

    });


    // RESET SERVICE FILTERS

    resetServices.addEventListener("click", function () {

        serviceSearch.value = "";

        selectedCategory = "all";

        filterButtons.forEach(function (button) {

            if (button.dataset.category === "all") {

                button.classList.add("active");

                button.setAttribute("aria-pressed", "true");

            } else {

                button.classList.remove("active");

                button.setAttribute("aria-pressed", "false");

            }

        });

        filterServices();

        serviceSearch.focus();

    });

    filterServices();

}


// EVENT DIRECTORY

const eventSearch = document.getElementById("event-search");

const eventFilters = document.querySelectorAll(".event-filter");

const eventItems = document.querySelectorAll(".event-item");

const eventResults = document.getElementById("event-results");

const noEvents = document.getElementById("no-events");

const resetEvents = document.getElementById("reset-events");


// EVENT CALENDAR

const calendarMonth = document.getElementById("calendar-month");

const calendarDays = document.getElementById("calendar-days");

const previousMonth = document.getElementById("previous-month");

const nextMonth = document.getElementById("next-month");

const clearEventDate = document.getElementById("clear-event-date");


// CHECK EVENT PAGE

if (eventSearch && calendarDays && eventResults &&
    noEvents && resetEvents && calendarMonth &&
    previousMonth && nextMonth && clearEventDate) {

    let selectedEventCategory = "all";

    let selectedEventDate = "";

    const today = new Date();

    let currentMonth = 11;

    let currentYear = 2026;

    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];


    // FORMAT CALENDAR DATE

    function formatEventDate(year, month, day) {

        const formattedMonth = String(month + 1).padStart(2, "0");

        const formattedDay = String(day).padStart(2, "0");

        return year + "-" + formattedMonth + "-" + formattedDay;

    }


    // GET AVAILABLE EVENT DATES

    const availableEventDates = [];

    eventItems.forEach(function (event) {

        availableEventDates.push(event.dataset.date);

    });


    // DISPLAY EVENT CALENDAR

    function displayCalendar() {

        calendarDays.innerHTML = "";

        calendarMonth.textContent =
            monthNames[currentMonth] + " " + currentYear;


        // FIRST DAY OF THE MONTH

        const firstDay = new Date(
            currentYear,
            currentMonth,
            1
        ).getDay();

        const startingDay = (firstDay + 6) % 7;


        // TOTAL DAYS IN THE MONTH

        const totalDays = new Date(
            currentYear,
            currentMonth + 1,
            0
        ).getDate();


        // EMPTY CALENDAR SPACES

        for (let i = 0; i < startingDay; i++) {

            const emptyDay = document.createElement("span");

            emptyDay.classList.add("calendar-day", "empty");

            emptyDay.setAttribute("aria-hidden", "true");

            calendarDays.appendChild(emptyDay);

        }


        // CREATE CALENDAR DAYS

        for (let day = 1; day <= totalDays; day++) {

            const fullDate = formatEventDate(
                currentYear,
                currentMonth,
                day
            );

            const hasEvent =
                availableEventDates.includes(fullDate);

            let calendarDay;

            if (hasEvent) {

                calendarDay = document.createElement("button");

                calendarDay.type = "button";

            } else {

                calendarDay = document.createElement("span");

            }

            calendarDay.classList.add("calendar-day");

            calendarDay.textContent = day;


            // HIGHLIGHT TODAY

            if (
                day === today.getDate() &&
                currentMonth === today.getMonth() &&
                currentYear === today.getFullYear()
            ) {

                calendarDay.classList.add("today");

            }


            // HIGHLIGHT AVAILABLE EVENTS

            if (hasEvent) {

                calendarDay.classList.add("has-event");

                calendarDay.setAttribute(
                    "aria-label",
                    day + " " +
                    monthNames[currentMonth] + " " +
                    currentYear + ", available events"
                );

                calendarDay.setAttribute(
                    "aria-pressed",
                    String(selectedEventDate === fullDate)
                );


                // SELECT EVENT DATE

                calendarDay.addEventListener("click", function () {

                    selectedEventDate = fullDate;

                    eventSearch.value = "";

                    selectedEventCategory = "all";

                    updateEventButtons();

                    filterEvents();


                    // UPDATE SELECTED CALENDAR DATE

                    const allCalendarDays =
                        calendarDays.querySelectorAll(".has-event");

                    allCalendarDays.forEach(function (item) {

                        item.classList.remove("selected");

                        item.setAttribute("aria-pressed", "false");

                    });

                    calendarDay.classList.add("selected");

                    calendarDay.setAttribute("aria-pressed", "true");

                    document.getElementById("upcoming-events")
                        .scrollIntoView({
                            behavior: window.matchMedia(
                                "(prefers-reduced-motion: reduce)"
                            ).matches ? "auto" : "smooth"
                        });

                });

            }


            // DISPLAY SELECTED DATE

            if (selectedEventDate === fullDate) {

                calendarDay.classList.add("selected");

            }

            calendarDays.appendChild(calendarDay);

        }

    }


    // PREVIOUS MONTH BUTTON

    previousMonth.addEventListener("click", function () {

        currentMonth--;

        if (currentMonth < 0) {

            currentMonth = 11;

            currentYear--;

        }

        displayCalendar();

    });


    // NEXT MONTH BUTTON

    nextMonth.addEventListener("click", function () {

        currentMonth++;

        if (currentMonth > 11) {

            currentMonth = 0;

            currentYear++;

        }

        displayCalendar();

    });


    // FILTER COMMUNITY EVENTS

    function filterEvents() {

        const searchText =
            eventSearch.value.toLowerCase().trim();

        let visibleEvents = 0;

        eventItems.forEach(function (event) {

            const eventCategory = event.dataset.category;

            const eventDate = event.dataset.date;

            const eventText = event.textContent.toLowerCase();

            const categoryMatch =
                selectedEventCategory === "all" ||
                eventCategory === selectedEventCategory;

            const dateMatch =
                selectedEventDate === "" ||
                eventDate === selectedEventDate;

            const searchMatch =
                eventText.includes(searchText);

            if (categoryMatch && dateMatch && searchMatch) {

                event.hidden = false;

                visibleEvents++;

            } else {

                event.hidden = true;

            }

        });


        // UPDATE EVENT RESULTS

        if (visibleEvents === 1) {

            eventResults.textContent = "Showing 1 event";

        } else {

            eventResults.textContent =
                "Showing " + visibleEvents + " events";

        }


        // DISPLAY NO EVENT RESULTS

        if (visibleEvents === 0) {

            noEvents.hidden = false;

        } else {

            noEvents.hidden = true;

        }

    }


    // UPDATE EVENT CATEGORY BUTTONS

    function updateEventButtons() {

        eventFilters.forEach(function (button) {

            if (button.dataset.category === selectedEventCategory) {

                button.classList.add("active");

                button.setAttribute("aria-pressed", "true");

            } else {

                button.classList.remove("active");

                button.setAttribute("aria-pressed", "false");

            }

        });

    }


    // EVENT SEARCH

    eventSearch.addEventListener("input", filterEvents);


    // EVENT CATEGORY FILTERS

    eventFilters.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedEventCategory = button.dataset.category;

            updateEventButtons();

            filterEvents();

        });

    });


    // CLEAR SELECTED EVENT DATE

    clearEventDate.addEventListener("click", function () {

        selectedEventDate = "";

        displayCalendar();

        filterEvents();

    });


    // RESET ALL EVENT FILTERS

    resetEvents.addEventListener("click", function () {

        eventSearch.value = "";

        selectedEventCategory = "all";

        selectedEventDate = "";

        updateEventButtons();

        displayCalendar();

        filterEvents();

        eventSearch.focus();

    });


    // INITIAL EVENT CALENDAR

    displayCalendar();

    filterEvents();

}


// BOOKING PAGE

const bookingForm = document.getElementById("booking-form");

const bookingEvent = document.getElementById("booking-event");

const bookingParticipants =
    document.getElementById("booking-participants");

const bookingConfirmation =
    document.getElementById("booking-confirmation");


// CHECK BOOKING PAGE

if (bookingForm && bookingEvent &&
    bookingParticipants && bookingConfirmation) {


    // EVENT INFORMATION

    const bookingEvents = {

        mindfulness: {

            name: "Mindfulness & Relaxation Workshop",

            date: "Saturday, 12 December 2026",

            time: "10:00 AM - 11:00 AM",

            location: "FIVO Wellbeing Room",

            image: "Serene Indoor Meditation Sanctuary-1.png",

            description: "Learn relaxation techniques and improve your mental wellbeing."

        },

        fitness: {

            name: "Community Fitness Session",

            date: "Sunday, 13 December 2026",

            time: "9:00 AM - 10:00 AM",

            location: "FIVO Activity Hall",

            image: "factivity.png",

            description: "Stay active through enjoyable group fitness activities."

        },

        walking: {

            name: "Community Walking Group",

            date: "Wednesday, 16 December 2026",

            time: "10:00 AM - 11:30 AM",

            location: "Community Park",

            image: "Friends Walking Through the Park.png",

            description: "Enjoy outdoor exercise and connect with your community."

        },

        family: {

            name: "Family Fun Day",

            date: "Saturday, 19 December 2026",

            time: "11:00 AM - 2:00 PM",

            location: "FIVO Community Hall",

            image: "fff.png",

            description: "Enjoy creative activities and meaningful family experiences."

        },

        social: {

            name: "Community Coffee Morning",

            date: "Sunday, 20 December 2026",

            time: "10:00 AM - 12:00 PM",

            location: "FIVO Community Lounge",

            image: "Warm Community Gathering with Green Mugs-3.png",

            description: "Meet new people and build meaningful community connections."

        },

        gardening: {

            name: "Community Gardening Day",

            date: "Tuesday, 22 December 2026",

            time: "10:00 AM - 12:00 PM",

            location: "FIVO Community Garden",

            image: "fcg.png",

            description: "Connect with nature and contribute to a greener community."

        }

    };


    // BOOKING SUMMARY ELEMENTS

    const bookingImage =
        document.getElementById("booking-image");

    const summaryEvent =
        document.getElementById("summary-event");

    const summaryDescription =
        document.getElementById("summary-description");

    const summaryDate =
        document.getElementById("summary-date");

    const summaryTime =
        document.getElementById("summary-time");

    const summaryLocation =
        document.getElementById("summary-location");

    const summaryParticipants =
        document.getElementById("summary-participants");


    // UPDATE BOOKING SUMMARY

    function updateBookingSummary() {

        const selectedEvent =
            bookingEvents[bookingEvent.value];

        if (selectedEvent) {

            bookingImage.src = selectedEvent.image;

            bookingImage.hidden = false;

            summaryEvent.textContent = selectedEvent.name;

            summaryDescription.textContent =
                selectedEvent.description;

            summaryDate.textContent = selectedEvent.date;

            summaryTime.textContent = selectedEvent.time;

            summaryLocation.textContent =
                selectedEvent.location;

        } else {

            bookingImage.hidden = true;

            summaryEvent.textContent = "No Event Selected";

            summaryDescription.textContent =
                "Select an event to view your booking details.";

            summaryDate.textContent = "Date not selected";

            summaryTime.textContent = "Time not selected";

            summaryLocation.textContent =
                "Location not selected";

        }

        const participants = bookingParticipants.value;

        if (participants === "1") {

            summaryParticipants.textContent = "1 Participant";

        } else {

            summaryParticipants.textContent =
                participants + " Participants";

        }

    }


    // AUTOMATIC EVENT SELECTION

    const bookingParameters =
        new URLSearchParams(window.location.search);

    const selectedBookingEvent =
        bookingParameters.get("event");

    if (
        Object.prototype.hasOwnProperty.call(
            bookingEvents,
            selectedBookingEvent
        )
    ) {

        bookingEvent.value = selectedBookingEvent;

    }


    // EVENT SELECTION CHANGE

    bookingEvent.addEventListener(
        "change",
        updateBookingSummary
    );


    // PARTICIPANT SELECTION CHANGE

    bookingParticipants.addEventListener(
        "change",
        updateBookingSummary
    );


    // BOOKING REFERENCE NUMBER

    function generateBookingReference() {

        const reference = crypto.randomUUID()
            .slice(0, 8)
            .toUpperCase();

        return "FIVO-" + reference;

    }


    // BOOKING FORM SUBMISSION

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // GET BOOKING INFORMATION

        const selectedEvent =
            bookingEvents[bookingEvent.value];

        const nameInput =
            document.getElementById("booking-name");

        const fullName = nameInput.value.trim();

        const participants = bookingParticipants.value;

        const bookingError =
            document.getElementById("booking-error");


        // CHECK BOOKING DETAILS

        if (!selectedEvent) {

            bookingError.textContent =
                "Please select an event.";

            bookingError.hidden = false;

            bookingEvent.focus();

            return;

        }

        if (fullName.length < 2) {

            bookingError.textContent =
                "Please enter your full name.";

            bookingError.hidden = false;

            nameInput.focus();

            return;

        }

        bookingError.hidden = true;


        // GENERATE BOOKING REFERENCE

        const reference = generateBookingReference();


        // SAVE DEMONSTRATION BOOKING

        const bookingDetails = {

            reference: reference,

            event: selectedEvent.name,

            date: selectedEvent.date,

            time: selectedEvent.time,

            location: selectedEvent.location,

            participants: participants

        };

        try {

            const savedBookings = JSON.parse(
                localStorage.getItem("fivoBookings") || "[]"
            );

            savedBookings.push(bookingDetails);

            localStorage.setItem(
                "fivoBookings",
                JSON.stringify(savedBookings)
            );

        } catch (error) {

            console.warn(
                "Booking could not be saved locally.",
                error
            );

        }


        // DISPLAY BOOKING CONFIRMATION

        document.getElementById(
            "confirmation-message"
        ).textContent =
            "Thank you, " + fullName +
            "! Your demonstration booking is confirmed.";

        document.getElementById(
            "booking-reference"
        ).textContent = reference;

        document.getElementById(
            "confirmation-event"
        ).textContent =
            "Event: " + selectedEvent.name;

        document.getElementById(
            "confirmation-date"
        ).textContent =
            "Date: " + selectedEvent.date;

        document.getElementById(
            "confirmation-time"
        ).textContent =
            "Time: " + selectedEvent.time;

        document.getElementById(
            "confirmation-location"
        ).textContent =
            "Location: " + selectedEvent.location;

        document.getElementById(
            "confirmation-participants"
        ).textContent =
            "Participants: " + participants;


        // HIDE BOOKING FORM

        document.querySelector(
            ".booking-section"
        ).hidden = true;


        // SHOW BOOKING CONFIRMATION

        bookingConfirmation.hidden = false;

        bookingConfirmation.focus();

        bookingConfirmation.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"

        });

    });


    // PRINT BOOKING CONFIRMATION

    document.getElementById(
        "print-booking"
    ).addEventListener("click", function () {

        window.print();

    });


    // INITIAL BOOKING SUMMARY

    updateBookingSummary();

}


// COMMUNITY PAGE

const communityFilters =
    document.querySelectorAll(".community-filter");

const communityStories =
    document.querySelectorAll(".community-story");

const communityResults =
    document.getElementById("community-results");

const communityReadMore =
    document.querySelectorAll(".community-read-more");


// CHECK COMMUNITY PAGE

if (communityResults && communityStories.length > 0) {

    let selectedCommunityCategory = "all";


    // FILTER COMMUNITY STORIES

    function filterCommunityStories() {

        let visibleStories = 0;

        communityStories.forEach(function (story) {

            const storyCategory = story.dataset.category;

            if (
                selectedCommunityCategory === "all" ||
                storyCategory === selectedCommunityCategory
            ) {

                story.hidden = false;

                visibleStories++;

            } else {

                story.hidden = true;

            }

        });


        // UPDATE COMMUNITY RESULTS

        if (visibleStories === 1) {

            communityResults.textContent =
                "Showing 1 story";

        } else {

            communityResults.textContent =
                "Showing " + visibleStories + " stories";

        }

    }


    // COMMUNITY CATEGORY BUTTONS

    communityFilters.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCommunityCategory =
                button.dataset.category;


            // REMOVE ACTIVE CATEGORY

            communityFilters.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });


            // SET ACTIVE CATEGORY

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");


            // DISPLAY FILTERED STORIES

            filterCommunityStories();

        });

    });


    // COMMUNITY READ MORE BUTTONS

    communityReadMore.forEach(function (button) {

        button.addEventListener("click", function () {

            const storyId =
                button.getAttribute("aria-controls");

            const fullStory =
                document.getElementById(storyId);

            if (!fullStory) {

                return;

            }


            // EXPAND COMMUNITY STORY

            if (fullStory.hidden) {

                fullStory.hidden = false;

                button.textContent = "Read Less";

                button.setAttribute("aria-expanded", "true");

            } else {


                // COLLAPSE COMMUNITY STORY

                fullStory.hidden = true;

                button.textContent = "Read More";

                button.setAttribute("aria-expanded", "false");

            }

        });

    });


    // INITIAL COMMUNITY STORIES

    filterCommunityStories();

}


// CONTACT PAGE

const supportForm =
    document.getElementById("support-form");

const supportMessage =
    document.getElementById("support-message");

const supportCharacterCount =
    document.getElementById("support-character-count");

const supportSuccess =
    document.getElementById("support-success");

const supportNewMessage =
    document.getElementById("support-new-message");


// CHECK CONTACT PAGE

if (supportForm && supportMessage &&
    supportCharacterCount && supportSuccess &&
    supportNewMessage) {

    const supportName =
        document.getElementById("support-name");

    const supportError =
        document.getElementById("support-error");


    // UPDATE MESSAGE CHARACTER COUNTER

    function updateSupportCharacterCount() {

        const characterLength =
            supportMessage.value.length;

        supportCharacterCount.textContent =
            characterLength + " / 500 characters";

    }


    // MESSAGE INPUT EVENT

    supportMessage.addEventListener(
        "input",
        updateSupportCharacterCount
    );


    // CONTACT FORM SUBMISSION

    supportForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // GET CONTACT INFORMATION

        const fullName = supportName.value.trim();

        const message = supportMessage.value.trim();


        // VALIDATE FULL NAME

        if (fullName.length < 2) {

            supportError.textContent =
                "Please enter your full name.";

            supportError.hidden = false;

            supportName.focus();

            return;

        }


        // VALIDATE CONTACT MESSAGE

        if (message.length < 10) {

            supportError.textContent =
                "Please enter a message of at least 10 characters.";

            supportError.hidden = false;

            supportMessage.focus();

            return;

        }


        // HIDE ERROR MESSAGE

        supportError.hidden = true;


        // DISPLAY SUCCESS MESSAGE

        document.getElementById(
            "support-success-message"
        ).textContent =
            "Thank you, " + fullName +
            "! Your demonstration message has been accepted.";


        // HIDE CONTACT FORM

        supportForm.hidden = true;


        // SHOW CONTACT CONFIRMATION

        supportSuccess.hidden = false;

        supportSuccess.focus();

        supportSuccess.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"

        });

    });


    // SEND ANOTHER MESSAGE

    supportNewMessage.addEventListener("click", function () {

        supportForm.reset();

        supportError.hidden = true;

        supportSuccess.hidden = true;

        supportForm.hidden = false;

        updateSupportCharacterCount();

        supportName.focus();

    });


    // INITIAL CHARACTER COUNTER

    updateSupportCharacterCount();

}

// BACKGROUND MUSIC

const backgroundMusic = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");

if (backgroundMusic && musicToggle) {

    backgroundMusic.volume = 0.25;
    backgroundMusic.loop = true;

    backgroundMusic.volume = 0.25;
backgroundMusic.loop = true;

backgroundMusic.autoplay =
    localStorage.getItem("fivoMusic") !== "paused";

if (!backgroundMusic.autoplay) {

    backgroundMusic.pause();

}

    const savedMusicTime = Number(
        sessionStorage.getItem("fivoMusicTime")
    ) || 0;

    // UPDATE MUSIC BUTTON

    function updateMusicButton() {

        if (backgroundMusic.paused) {

            musicToggle.innerHTML = '<i class="fas fa-music"></i>';
            musicToggle.setAttribute("aria-label", "Play background music");

        } else {

            musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
            musicToggle.setAttribute("aria-label", "Pause background music");

        }

    }

    // PLAY BACKGROUND MUSIC

    function playBackgroundMusic() {

        backgroundMusic.play().catch(() => {
            updateMusicButton();
        });

    }

    // RESUME MUSIC POSITION

    function resumeMusic() {

        if (savedMusicTime < backgroundMusic.duration) {

            backgroundMusic.currentTime = savedMusicTime;

        }

        if (localStorage.getItem("fivoMusic") !== "paused") {

            playBackgroundMusic();

        }

    }

    if (backgroundMusic.readyState >= 1) {

        resumeMusic();

    } else {

        backgroundMusic.addEventListener(
            "loadedmetadata", resumeMusic, { once: true }
        );

    }

    // SAVE MUSIC POSITION

    window.addEventListener("pagehide", function () {

        if (backgroundMusic.readyState >= 1) {

            sessionStorage.setItem(
                "fivoMusicTime",
                backgroundMusic.currentTime
            );

        }

    });

    // AUTOMATIC PLAYBACK AFTER INTERACTION

    document.addEventListener("click", function (event) {

        if (!musicToggle.contains(event.target) &&
            localStorage.getItem("fivoMusic") !== "paused" &&
            backgroundMusic.paused) {

            playBackgroundMusic();

        }

    });

    // PLAY AND PAUSE BUTTON

    musicToggle.addEventListener("click", function () {

        if (backgroundMusic.paused) {

            localStorage.setItem("fivoMusic", "playing");
            playBackgroundMusic();

        } else {

            backgroundMusic.pause();
            localStorage.setItem("fivoMusic", "paused");

        }

    });

    backgroundMusic.addEventListener("play", updateMusicButton);
    backgroundMusic.addEventListener("pause", updateMusicButton);

    updateMusicButton();

}

// FIVO CHATBOT

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotWindow = document.getElementById("chatbot-window");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotForm = document.getElementById("chatbot-form");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotQuestions = document.querySelectorAll(".chatbot-question");

if (chatbotToggle && chatbotWindow && chatbotForm) {

    // OPEN CHATBOT

    function openChatbot() {

        chatbotWindow.hidden = false;
        chatbotToggle.setAttribute("aria-expanded", "true");
        chatbotToggle.setAttribute("aria-label", "Close FIVO Assistant");
        chatbotToggle.innerHTML = '<i class="fas fa-times"></i>';

        chatbotInput.focus();

    }


    // CLOSE CHATBOT

    function closeChatbot() {

        chatbotWindow.hidden = true;
        chatbotToggle.setAttribute("aria-expanded", "false");
        chatbotToggle.setAttribute("aria-label", "Open FIVO Assistant");
        chatbotToggle.innerHTML = '<i class="fas fa-robot"></i>';

        chatbotToggle.focus();

    }

    chatbotToggle.addEventListener("click", function () {

        if (chatbotWindow.hidden) {

            openChatbot();

        } else {

            closeChatbot();

        }

    });

    chatbotClose.addEventListener("click", closeChatbot);

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !chatbotWindow.hidden) {

            closeChatbot();

        }

    });


    // DISPLAY MESSAGES

    function addChatbotMessage(message, sender, link, linkText) {

        const messageBox = document.createElement("div");

        messageBox.className = sender === "user"
            ? "user-message"
            : "bot-message";

        const messageText = document.createElement("p");

        messageText.textContent = message;

        messageBox.appendChild(messageText);

        if (link && linkText) {

            const messageLink = document.createElement("a");

            messageLink.href = link;
            messageLink.textContent = linkText;

            messageBox.appendChild(messageLink);

        }

        chatbotMessages.appendChild(messageBox);

        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    }


    // CHATBOT RESPONSES

    function getChatbotResponse(message) {

        const question = message.toLowerCase().trim();


        // EMERGENCY SUPPORT

        if (/\b(suicide|suicidal|self harm|self-harm|kill myself|emergency)\b/.test(question)) {

            return {
                message: "I'm sorry you're experiencing this. FIVO is not an emergency or medical service. If you are in immediate danger, call 999. For urgent health advice in the UK, contact NHS 111.",
                link: "https://111.nhs.uk/",
                linkText: "Visit NHS 111"
            };

        }


        // BOOKING

        if (/\b(book|booking|register|registration|reserve|reservation)\b/.test(question)) {

            return {
                message: "You can book a wellbeing event through our online booking page. Select your preferred event and complete the demonstration registration form.",
                link: "booking.html",
                linkText: "Book an Event"
            };

        }


        // MENTAL WELLBEING

        if (/\b(mental|stress|anxiety|counselling|mindfulness|meditation|depression)\b/.test(question)) {

            return {
                message: "FIVO offers information about counselling, mindfulness and relaxation activities. Explore our mental wellbeing services. I cannot provide medical advice or diagnosis.",
                link: "services.html#mental-health",
                linkText: "Explore Mental Wellbeing"
            };

        }


        // FITNESS

        if (/\b(fitness|exercise|walking|gym|physical|workout|sports)\b/.test(question)) {

            return {
                message: "Stay active with our community fitness sessions and walking groups. Explore activities that support your physical wellbeing.",
                link: "services.html#fitness",
                linkText: "Explore Fitness Activities"
            };

        }


        // FAMILY SUPPORT

        if (/\b(family|families|parent|parents|children|kids)\b/.test(question)) {

            return {
                message: "FIVO provides family wellbeing activities and information about parent and family support.",
                link: "services.html#family",
                linkText: "Explore Family Support"
            };

        }


        // SOCIAL CONNECTION

        if (/\b(social|friends|friendship|lonely|loneliness|connection)\b/.test(question)) {

            return {
                message: "Our community social groups help people connect, meet new friends and participate in meaningful activities.",
                link: "services.html#social",
                linkText: "Explore Social Activities"
            };

        }


        // EVENTS

        if (/\b(event|events|workshop|workshops|calendar|upcoming)\b/.test(question)) {

            return {
                message: "Discover upcoming wellbeing workshops, fitness sessions, family activities and community gatherings through our events calendar.",
                link: "events.html",
                linkText: "View Upcoming Events"
            };

        }


        // SERVICES

        if (/\b(service|services|activities|wellbeing|wellness)\b/.test(question)) {

            return {
                message: "FIVO offers four main wellbeing categories: Mental Wellbeing, Physical Activities, Family Support and Social Connection.",
                link: "services.html",
                linkText: "Explore All Services"
            };

        }


        // COMMUNITY

        if (/\b(community|news|stories|volunteer|volunteering|gardening)\b/.test(question)) {

            return {
                message: "Discover community initiatives, wellbeing stories and opportunities to get involved with FIVO.",
                link: "community.html",
                linkText: "Visit Our Community"
            };

        }


        // OPENING HOURS

        if (/\b(hours|opening|closing|open|close)\b/.test(question)) {

            return {
                message: "Our demonstration opening hours are Monday to Friday, 9 AM to 6 PM, and Saturday, 10 AM to 4 PM. We are closed on Sundays.",
                link: "contact.html",
                linkText: "View Contact Information"
            };

        }


        // PRICE AND COST

        if (/\b(price|prices|cost|free|payment|fee|fees)\b/.test(question)) {

            return {
                message: "The events currently listed on our demonstration website are free to book.",
                link: "events.html",
                linkText: "Explore Free Events"
            };

        }


        // ACCESSIBILITY

        if (/\b(accessibility|accessible|disability|wheelchair)\b/.test(question)) {

            return {
                message: "FIVO aims to provide an inclusive and accessible experience. You can specify accessibility requirements when completing the demonstration booking form.",
                link: "contact.html",
                linkText: "Contact Accessibility Support"
            };

        }


        // CONTACT AND SUPPORT

        if (/\b(contact|support|help|email|phone|location|address)\b/.test(question)) {

            return {
                message: "You can visit our Contact and Support page for general enquiries, booking assistance and frequently asked questions.",
                link: "contact.html",
                linkText: "Contact and Support"
            };

        }


        // GREETINGS

        if (/\b(hello|hi|hey|good morning|good evening)\b/.test(question)) {

            return {
                message: "Hello! Welcome to FIVO. I can help you explore wellbeing services, upcoming events, bookings and community activities."
            };

        }


        // THANK YOU

        if (/\b(thanks|thank you|thankyou)\b/.test(question)) {

            return {
                message: "You're very welcome! We're happy to have you as part of the FIVO community."
            };

        }


        // ABOUT FIVO

        if (/\b(fivo|about|who are you)\b/.test(question)) {

            return {
                message: "FIVO is a community wellbeing website prototype designed to promote healthier lifestyles, social connections and accessible wellbeing activities.",
                link: "index.html",
                linkText: "Explore FIVO"
            };

        }


        // DEFAULT RESPONSE

        return {
            message: "I'm sorry, I couldn't understand your question. I'm a rule-based virtual assistant. You can ask me about services, events, bookings, fitness, family support or contact information."
        };

    }


    // TYPING INDICATOR

    function showChatbotTyping() {

        const typingBox = document.createElement("div");

        typingBox.className = "bot-message chatbot-typing";
        typingBox.setAttribute("aria-hidden", "true");

        typingBox.innerHTML = "<span></span><span></span><span></span>";

        chatbotMessages.appendChild(typingBox);

        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

        return typingBox;

    }


    // SEND MESSAGE

    let chatbotResponding = false;

    function sendChatbotMessage(message) {

        if (message.trim() === "" || chatbotResponding) {

            return;

        }

        chatbotResponding = true;

        addChatbotMessage(message, "user");

        chatbotInput.value = "";

        const typingBox = showChatbotTyping();

        setTimeout(function () {

            typingBox.remove();

            const response = getChatbotResponse(message);

            addChatbotMessage(
                response.message,
                "bot",
                response.link,
                response.linkText
            );

            chatbotResponding = false;

        }, 700);

    }


    // CHATBOT FORM

    chatbotForm.addEventListener("submit", function (event) {

        event.preventDefault();

        sendChatbotMessage(chatbotInput.value);

    });


    // SUGGESTED QUESTIONS

    chatbotQuestions.forEach(function (questionButton) {

        questionButton.addEventListener("click", function () {

            sendChatbotMessage(questionButton.textContent.trim());

        });

    });

}