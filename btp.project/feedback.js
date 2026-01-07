
    // 1. ARRAY to store feedback
    //We create an empty array to store all feedback entries.
    const feedbackList = [];

    // 2. OBJECT constructor for each feedback entry
    //We define a constructor function to create Feedback objects.
    function Feedback(name, email, message) {
      this.name = name;
      this.email = email;
      this.message = message;
    }

    // 3. FUNCTION to display feedback
    //This function shows the full list of feedback on the webpage.
    function displayFeedback() {
      const output = document.getElementById("feedbackDisplay");
      output.innerHTML = "<h4>All Feedback:</h4>";

      // 4. LOOP through array
      //Uses a for loop to go through each feedback entry in the array.
      for (let i = 0; i < feedbackList.length; i++) {
        const f = feedbackList[i];
        output.innerHTML += `
          <div class="border p-2 mt-2">
            <strong>${f.name}</strong> (${f.email})<br>
            "${f.message}"
           </div>
        `;
      }
    }

    // 5. EVENT and CONDITIONAL VALIDATION
    //e.preventDefault() stops the page from refreshing.
    document.getElementById("feedbackForm").addEventListener("submit", function(e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      // Conditional check
      //If invalid, it shows an alert and stops.
      if (name === "" || email === "" || message.length < 5) {
        alert("Please fill out all fields and make sure feedback is at least 5 characters.");
        return;
      }

       // Create feedback object and add to array
       //Creates a new Feedback object.
       //Adds it to the feedbackList array.
     const feedback = new Feedback(name, email, message);
      feedbackList.push(feedback);

      //Resets the form to blank.
      //Calls the function to show all feedback.


      // Clear form
      this.reset();

      // Display updated list
      displayFeedback();
    });
