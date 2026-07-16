function addRecommendation() {

    // Get the recommendation text
    let recommendation = document.getElementById("new_recommendation").value;

    // Check if the textbox is empty
    if (recommendation.trim() === "") {
        alert("Please enter a recommendation.");
        return;
    }

    // Create a new recommendation card
    let newRecommendation = document.createElement("div");

    // Add the recommendation class
    newRecommendation.className = "recommendation";

    // Add the recommendation text
    newRecommendation.innerHTML = recommendation;

    // Add it to the recommendation list
    document.getElementById("recommendation-list").appendChild(newRecommendation);

    // Show success message
    alert("Thank you! Your recommendation has been added successfully.");

    // Clear the textbox
    document.getElementById("new_recommendation").value = "";
}