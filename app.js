    import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
    import { getAuth,
        createUserWithEmailAndPassword,
        signInWithEmailAndPassword,
        signOut,
        onAuthStateChanged
    } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

    const firebaseConfig = {
        apiKey: "AIzaSyAvi9QBY2dhrybqQ8g1_OM_xgyW1uQmGIY",
        authDomain: "authentification-45928.firebaseapp.com",
        projectId: "authentification-45928",
        storageBucket: "authentification-45928.firebasestorage.app",
        messagingSenderId: "1003941603629",
        appId: "1:1003941603629:web:0240fe56632428aee70ba4",
        measurementId: "G-K2DWPXP9VH"
    };

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);

    let sbtn = document.querySelector("#sbtn");

    if (sbtn) {
        sbtn.addEventListener("click", () => {
            let email = document.querySelector("#email").value.trim();
            let password = document.querySelector("#password").value.trim();

            // Detect if it's signup.html or index.html
            if (window.location.pathname.includes("signup.html")) {
                let confirmPassword = document.querySelector("#confirmPassword").value.trim();

                if (password !== confirmPassword) {
                    alert("Passwords do not match!");
                    return;
                }

                createUserWithEmailAndPassword(auth, email, password)
                    .then((userCredential) => {
                        alert("Signup successful!");
                        window.location.href = "index.html"; // Redirect to login page
                    })
                    .catch((error) => {
                        alert("Error: " + error.message);
                    });

            } else { 
                // Login page
                signInWithEmailAndPassword(auth, email, password)
                    .then((userCredential) => {
                        alert("Login successful!");
                        window.location.href = "welcome.html"; // Redirect to dashboard
                    })
                    .catch((error) => {
                        alert("Error: " + error.message);
                    });
            }
    });
}
//welcome page
if (path.includes("welcome.html")) {
    const userEmailElement = document.getElementById("userEmail");
    const logoutBtn = document.getElementById("logoutBtn");

    onAuthStateChanged(auth, (user) => {
        if (user) {
            if (userEmailElement) {
                userEmailElement.textContent = "Logged in as: " + user.email;
            }
        } else {
            window.location.href = "index.html";
        }
    });

    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            signOut(auth)
                .then(() => {
                    alert("Logged out successfully!");
                    window.location.href = "index.html";
                })
                .catch((error) => {
                    alert("Error: " + error.message);
                });
        });
    }
}
