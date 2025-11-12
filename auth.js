// SIGN UP

const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupConfirm").value;

    if (password !== confirm) {
      alert("Passwords do not match!");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some((user) => user.email === email)) {
      alert("Email already exists!");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    window.location.href = "login.html";
  });
}

// LOGIN

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      alert("Invalid email or password!");
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    alert(`Welcome back, ${user.name}!`);
    window.location.href = "index.html"; // redirect after login
  });
}

// NAVBAR LOGIN STATUS & LOGOUT

const accountSection = document.querySelector(".account ul");
const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (accountSection) {
  if (loggedUser) {
    accountSection.innerHTML = `
      <li style="color:black;">Welcome, ${loggedUser.name}</li>
      <li><button id="logoutBtn" class="white_btn" style="padding:0; margin-top:0">Logout</button></li>
    `;
    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("loggedInUser");
      alert("You have been logged out.");
      window.location.href = "index.html";
    });
  } else {
    accountSection.innerHTML = `
      <li><a href="login.html" class="white_btn" style="padding:10px 20px;">Login</a></li>
      <li><a href="signup.html" class="red_btn" style="padding:10px 20px;">Sign Up</a></li>
    `;
  }
}


// BOOK TABLE PAGE PROTECTION

if (window.location.pathname.endsWith("book.html")) {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user) {
    alert("Please log in to access the Book Table page.");
    window.location.href = "login.html";
  }
}


// BOOK TABLE FORM HANDLER

const bookForm = document.getElementById("bookForm");

if (bookForm) {
  bookForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;

    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user) {
      alert("Please log in to make a booking.");
      window.location.href = "login.html";
      return;
    }

    // Retrieve existing bookings or create an empty array
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Create a booking object
    const booking = {
      userEmail: user.email,
      fullName,
      email,
      date,
      time,
      guests,
      createdAt: new Date().toISOString(),
    };

    // Save booking
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    // Also save the date alone if needed separately
    localStorage.setItem("lastBookingDate", date);

    alert(`Table booked successfully for ${date} at ${time}`);
    bookForm.reset();
  });
}







// (Optional): Retrieve or display the last booked date

const lastDate = localStorage.getItem("lastBookingDate");
if (lastDate) {
  console.log("Your last booking date was:", lastDate);
}
