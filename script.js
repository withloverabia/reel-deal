// Reel Deal - booking logic

// An array of objects: one object per movie
const movies = [
  { title: "Jumanji", price: 800, times: ["2:00 PM", "6:00 PM", "9:30 PM"] },
  { title: "Doomsday", price: 700, times: ["1:00 PM", "4:30 PM", "8:00 PM"] },
  { title: "Dune", price: 600, times: ["3:00 PM", "7:00 PM"] }
];


let selectedMovie = -1;   
let selectedTime = "";
let bookings = 0;


function showMovies() {
  const box = document.getElementById("movieButtons");
  for (let i = 0; i < movies.length; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = movies[i].title + " (Rs. " + movies[i].price + ")";
    btn.addEventListener("click", function () {
      chooseMovie(i);
    });
    box.appendChild(btn);
  }
}


function chooseMovie(index) {
  selectedMovie = index;
  selectedTime = "";
  document.getElementById("chosenMovie").textContent = "Movie: " + movies[index].title;
  document.getElementById("chosenTime").textContent = "Now pick a showtime.";

  const box = document.getElementById("timeButtons");
  box.innerHTML = "";   // clear old showtime buttons
  for (let i = 0; i < movies[index].times.length; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = movies[index].times[i];
    btn.addEventListener("click", function () {
      selectedTime = movies[index].times[i];
      document.getElementById("chosenTime").textContent = "Showtime: " + selectedTime;
    });
    box.appendChild(btn);
  }
}


function calculateTotal(price, tickets) {
  return price * tickets;
}


function bookTickets() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;
  const tickets = Number(document.getElementById("tickets").value);  // .value is a string!
  const message = document.getElementById("message");

  if (selectedMovie === -1) {
    message.textContent = "Please choose a movie first.";
  } else if (selectedTime === "") {
    message.textContent = "Please choose a showtime.";
  } else if (name === "" || email === "") {
    message.textContent = "Please enter your name and email.";
  } else if (date === "") {
    message.textContent = "Please pick a date.";
  } else if (tickets < 1 || tickets > 10) {
    message.textContent = "You can book between 1 and 10 tickets.";
  } else {
    let total = calculateTotal(movies[selectedMovie].price, tickets);
    let note = "";

    if (tickets >= 5) {
      total = total - total * 0.1;   // 10% discount
      note = " (10% group discount applied)";
    }

    message.textContent = "Thank you, " + name + "! " + tickets + " ticket(s) for " +
      movies[selectedMovie].title + " at " + selectedTime + " on " + date +
      ". Total: Rs. " + total + note;

    bookings++;
    document.getElementById("counter").textContent = "Bookings made: " + bookings;
  }
}

// Start the page
showMovies();
document.getElementById("bookBtn").addEventListener("click", bookTickets);