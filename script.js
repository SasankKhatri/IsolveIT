function addTicket() {
  let name = document.getElementById("nameInput").value;
  let email = document.getElementById("emailInput").value;
  let message = document.getElementById("issueInput").value;

  if (!name || !email || !message) {
    alert("Please fill all fields");
    return;
  }

  // Send email
  emailjs.send("service_io5wb1a", "template_igfpfp6", {
    name: name,
    email: email,
    message: message
  })
  .then(function(response) {
      console.log("SUCCESS!", response);
      alert("Email sent successfully!");
  })
  .catch(function(error) {
      console.log("FAILED...", error);
      alert("Error sending email");
  });

  // Add to list (UI)
  let li = document.createElement("li");
  li.textContent = name + " - " + message;

  li.onclick = function () {
    li.style.textDecoration = "line-through";
  };

  document.getElementById("ticketList").appendChild(li);

  // Clear inputs
  document.getElementById("nameInput").value = "";
  document.getElementById("emailInput").value = "";
  document.getElementById("issueInput").value = "";
}