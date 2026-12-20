// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCyt84SGNxX8IO2FCmlksdlMpKIIsGi20o",
  authDomain: "scamsignal-a3a6f.firebaseapp.com",
  projectId: "scamsignal-a3a6f",
  storageBucket: "scamsignal-a3a6f.firebasestorage.app",
  messagingSenderId: "695284498235",
  appId: "1:695284498235:web:40b10f719f0e7a36d9411e",
  measurementId: "G-2ZPE1Z2564"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Connect Firestore
const db = firebase.firestore();

let isTamil = false;

const scamPatterns = [
    {
        keyword: "bank",
        title: "Bank Account Scam Awareness",
        message: "Be careful of messages asking you to share bank details or OTP.",
        tamilMessage: "வங்கி விவரங்கள் அல்லது OTP-ஐ யாரிடமும் பகிர வேண்டாம்."
    },
    {
        keyword: "job",
        title: "Fake Job Offer Awareness",
        message: "Be careful of job offers asking for advance registration fees.",
        tamilMessage: "வேலை வழங்குவதாகக் கூறி முன்பணம் அல்லது பதிவு கட்டணம் கேட்கும் செய்திகளை நம்ப வேண்டாம்."
    },
    {
        keyword: "lottery",
        title: "Lottery Scam Awareness",
        message: "Be careful of unexpected prize messages asking for payment.",
        tamilMessage: "எதிர்பாராத பரிசு கிடைத்ததாகக் கூறி பணம் கேட்கும் செய்திகளை நம்ப வேண்டாம்."
    },
    {
        keyword: "otp",
        title: "OTP Scam Awareness",
        message: "Never share your OTP with anyone.",
        tamilMessage: "உங்கள் OTP எண்ணை யாரிடமும் பகிர வேண்டாம்."
    }
];

// SEARCH FUNCTION
document.getElementById("searchButton").addEventListener("click", function() {

    let keyword = document.getElementById("searchInput").value.toLowerCase().trim();
    let output = document.getElementById("searchResults");

    let cards = document.querySelectorAll(".awareness-card");

    // Remove old highlights
    cards.forEach(function(card) {
        card.style.border = "none";
    });

    if (keyword === "") {
        output.innerText = isTamil
            ? "தயவுசெய்து ஒரு சொல்லை உள்ளிடுங்கள்!"
            : "Please enter a keyword!";
        return;
    }

    let results = scamPatterns.filter(function(item) {
        return item.keyword.includes(keyword) || keyword.includes(item.keyword);
    });

    if (results.length > 0) {

        output.innerHTML = results.map(function(item) {
            return `
                <h3>${item.title}</h3>
                <p>${item.message}</p>
                <p>${item.tamilMessage}</p>
            `;
        }).join("");

        results.forEach(function(item) {
            cards.forEach(function(card) {
                if (card.innerText.toLowerCase().includes(item.keyword)) {
                    card.style.border = "3px solid #173b68";
                }
            });
        });

    } else {
        output.innerText = isTamil
            ? "பொருத்தமான விழிப்புணர்வு தகவல் கிடைக்கவில்லை. விழிப்புடன் இருங்கள்!"
            : "No matching awareness pattern found. Stay alert!";
    }

});
// CLEAR SEARCH
document.getElementById("clearButton").addEventListener("click", function() {

    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").innerHTML = "";

    let cards = document.querySelectorAll(".awareness-card");

    cards.forEach(function(card) {
        card.style.border = "none";
    });

});
// REPORT FUNCTION
document.getElementById("reportButton").addEventListener("click", function() {

    let message = document.getElementById("reportMessage").value.trim();
    let result = document.getElementById("reportResult");

    if (message === "") {
        result.innerText = "Please describe a suspicious message pattern.";
    } else {
        result.innerText = "Demo report added on this page. It has not been sent to a review team.";
        document.getElementById("reportMessage").value = "";
    }

});

// LANGUAGE SWITCH
document.getElementById("languageButton").addEventListener("click", function() {

    if (isTamil === false) {

        document.getElementById("mainHeading").innerText = "ScamSignal-க்கு வரவேற்கிறோம்!";
        document.getElementById("tagline").innerText = "பதிலளிக்கும் முன் மோசடி முறைகளை அடையாளம் காணுங்கள்.";
        document.getElementById("languageButton").innerText = "English";
        document.getElementById("safetyHeading").innerText = "விழிப்புடன் இருங்கள். பாதுகாப்பாக இருங்கள்.";
        document.getElementById("introText").innerText = "சந்தேகத்திற்குரிய செய்தி முறைகளை அறிந்து, இணையத்தில் பாதுகாப்பாக இருக்க கற்றுக்கொள்ளுங்கள்.";
        document.getElementById("exploreButton").innerText = "விழிப்புணர்வைப் பாருங்கள்";
        document.getElementById("aboutHeading").innerText = "ScamSignal என்றால் என்ன?";
        document.getElementById("aboutText").innerText = "சந்தேகத்திற்குரிய செய்திகளை அடையாளம் காணவும், இணைய மோசடி முறைகளைப் புரிந்துகொள்ளவும் ScamSignal உதவுகிறது.";
        document.getElementById("aboutSecondText").innerText = "விழிப்புடன் இருங்கள், தகவல்களை அறிந்து இணையத்தில் பாதுகாப்பான முடிவுகளை எடுங்கள்.";
        document.getElementById("searchHeading").innerText = "மோசடி முறைகளைத் தேடுங்கள்";
        document.getElementById("searchDescription").innerText = "சந்தேகத்திற்குரிய செய்தி முறைகளைத் தேடி அறிந்து கொள்ளுங்கள்.";
        document.getElementById("searchInput").placeholder = "சந்தேகத்திற்குரிய செய்தி சொல்லை உள்ளிடுங்கள்";
        document.getElementById("searchButton").innerText = "தேடு";
        document.getElementById("reportHeading").innerText = "சந்தேகத்திற்குரிய செய்தியைப் புகாரளிக்கவும்";
        document.getElementById("reportDescription").innerText = "மற்றவர்கள் விழிப்புடன் இருக்க உதவும் வகையில் சந்தேகத்திற்குரிய செய்தி முறையைப் பகிரவும்.";
        document.getElementById("reportMessage").placeholder = "சந்தேகத்திற்குரிய செய்தி முறையை விவரிக்கவும். தனிப்பட்ட விவரங்களைச் சேர்க்க வேண்டாம்.";
        document.getElementById("reportButton").innerText = "புகாரைச் சமர்ப்பிக்கவும்";
document.querySelector("#awarenessLibrary h2").innerText = "மோசடி விழிப்புணர்வு நூலகம்";

document.querySelector("#awarenessLibrary > p").innerText = "பொதுவான இணைய மோசடி முறைகளைப் பற்றி அறிந்து கொள்ளுங்கள்.";

let cards = document.querySelectorAll(".awareness-card");

cards[0].querySelector("h3").innerText = "வங்கி மோசடி";
cards[0].querySelector("p").innerText = "சந்தேகத்திற்குரிய வங்கி செய்திகளை அடையாளம் காண கற்றுக்கொள்ளுங்கள்.";

cards[1].querySelector("h3").innerText = "போலி வேலை மோசடி";
cards[1].querySelector("p").innerText = "முன்பணம் கேட்கும் வேலை வாய்ப்புகள் குறித்து எச்சரிக்கையாக இருங்கள்.";

cards[2].querySelector("h3").innerText = "லாட்டரி மோசடி";
cards[2].querySelector("p").innerText = "எதிர்பாராத பரிசுச் செய்திகளைக் குறித்து எச்சரிக்கையாக இருங்கள்.";

cards[3].querySelector("h3").innerText = "OTP மோசடி";
cards[3].querySelector("p").innerText = "உங்கள் OTP-ஐ யாரிடமும் பகிர வேண்டாம்.";
        isTamil = true;

    } else {

        document.getElementById("mainHeading").innerText = "Welcome to ScamSignal";
        document.getElementById("tagline").innerText = "Recognize the pattern before you respond.";
        document.getElementById("languageButton").innerText = "தமிழ்";
        document.getElementById("safetyHeading").innerText = "Stay Alert. Stay Safe.";
        document.getElementById("introText").innerText = "Explore suspicious message patterns and learn how to stay safe online.";
        document.getElementById("exploreButton").innerText = "Explore Awareness";
        document.getElementById("aboutHeading").innerText = "What is ScamSignal?";
        document.getElementById("aboutText").innerText = "ScamSignal helps people recognize suspicious messages and understand common online scam patterns.";
        document.getElementById("aboutSecondText").innerText = "Learn, stay aware, and make safer decisions online.";
        document.getElementById("searchHeading").innerText = "Search Scam Patterns";
        document.getElementById("searchDescription").innerText = "Search and learn about suspicious message patterns.";
        document.getElementById("searchInput").placeholder = "Enter a suspicious message keyword";
        document.getElementById("searchButton").innerText = "Search";
        document.getElementById("reportHeading").innerText = "Report a Suspicious Message";
        document.getElementById("reportDescription").innerText = "Share a suspicious message pattern to help others stay alert.";
        document.getElementById("reportMessage").placeholder = "Describe the suspicious message pattern. Don't include personal details.";
        document.getElementById("reportButton").innerText = "Submit Report";
document.querySelector("#awarenessLibrary h2").innerText = "Scam Awareness Library";

document.querySelector("#awarenessLibrary > p").innerText = "Learn about common online scam patterns.";

let cards = document.querySelectorAll(".awareness-card");

cards[0].querySelector("h3").innerText = "Bank Scam";
cards[0].querySelector("p").innerText = "Learn how to identify suspicious bank-related messages.";

cards[1].querySelector("h3").innerText = "Fake Job Scam";
cards[1].querySelector("p").innerText = "Be careful of job offers asking for advance fees.";

cards[2].querySelector("h3").innerText = "Lottery Scam";
cards[2].querySelector("p").innerText = "Be cautious of unexpected prize messages.";

cards[3].querySelector("h3").innerText = "OTP Scam";
cards[3].querySelector("p").innerText = "Never share your OTP with anyone.";
        isTamil = false;
    }

});

console.log("ScamSignal JavaScript Connected!");

// Read all awareness tips from Firebase
db.collection("awarenessTips").orderBy("order").get()
.then((snapshot) => {
    console.log("Tips found:", snapshot.size);
    const cards = document.querySelectorAll(
        "#awarenessLibrary .awareness-card"
    );

    snapshot.docs.forEach((doc, index) => {
        const tip = doc.data();
        console.log("Firebase Tip:", tip);
        console.log("Title:", tip.title);
console.log("Description:", tip.description);
console.log("Field names:", Object.keys(tip));
        const card = cards[index];
        console.log("Card found:", index, card);
        if (card) {
            card.querySelector("h3").innerText = tip.title;
            card.querySelector("p").innerText = tip.description;
       console.log("Updated card:", card.innerText);
        }
    });
})
.catch((error) => {
    console.log("Firebase Error:", error);
});

   