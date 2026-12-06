//  elements
let options = ['planets', 'starships', 'vehicles', 'people', 'films', 'species'];

//  Select elements
const form = document.querySelector("form");
const select = document.querySelector("select");
const idInput = document.querySelector("input[type='number']");
const output = document.querySelector(".output");

options.forEach(function (option) {
    const optionEl = document.createElement("option");
    optionEl.value = option;
    optionEl.textContent = option;
    select.appendChild(optionEl);
});

//  Add a submit 
form.addEventListener("submit", function (event) {
    event.preventDefault();
    getData();
});


async function getData() {
    
    try {
        const category = select.value;
        const id = idInput.value;
        const url = `https://swapi.dev/api/${category}/${id}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Could not retrieve ${category} with ID ${id} (status ${response.status})`);
        }

        const data = await response.json();

       
        console.log(data);

        const firstThree = Object.entries(data).slice(0, 3);

        output.innerHTML = firstThree
            .map(([key, value]) => `${key}: ${value}`)
            .join("<br>");

        output.style.display = "block";
    } catch (error) {
        console.error(error);
        output.textContent = "Error: could not retrieve that resource. Try a different ID.";
        output.style.display = "block";
    }
}