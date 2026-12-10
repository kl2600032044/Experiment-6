async function loadRestaurants() {

    try {

        let response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Failed to load data");
        }

        let data = await response.json();

        let output = "";

        data.forEach(function(restaurant) {

            output += `
                <div class="card">
                    <h3>🍴 ${restaurant.name}</h3>
                    <p><b>Category:</b> ${restaurant.category}</p>
                    <p><b>Location:</b> ${restaurant.location}</p>
                </div>
            `;

        });

        document.getElementById("restaurantDetails").innerHTML = output;

    }

    catch(error) {

        document.getElementById("restaurantDetails").innerHTML =
            "<p>Unable to load restaurants. Please try again!</p>";

    }

}