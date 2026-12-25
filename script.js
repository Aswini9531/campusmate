
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId)
        .classList.remove("hidden");

    window.scrollTo(0, 0);
}

let items = JSON.parse(
    localStorage.getItem("campusItems") || "[]"
);

const form = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");
const search = document.getElementById("search");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const item = {
        name: document.getElementById("itemName").value.trim(),
        type: document.getElementById("itemType").value,
        location: document.getElementById("location").value.trim(),
        description: document.getElementById("description").value.trim(),
        contact: document.getElementById("contact").value.trim()
    };

    items.unshift(item);

    localStorage.setItem(
        "campusItems",
        JSON.stringify(items)
    );

    form.reset();
    displayItems();
    alert("Item reported successfully!");
});

function displayItems() {
    itemList.replaceChildren();

    const query = search.value.toLowerCase();

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query)
    );

    if (filteredItems.length === 0) {
        itemList.textContent = "No items found.";
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        const heading = document.createElement("h3");
        heading.textContent = item.name + " – " + item.type;

        card.appendChild(heading);

        const details = [
            "Location: " + item.location,
            "Description: " + item.description,
            "Contact: " + (item.contact || "Not provided")
        ];

        details.forEach(detail => {
            const p = document.createElement("p");
            p.textContent = detail;
            card.appendChild(p);
        });

        itemList.appendChild(card);
    });
}

search.addEventListener("input", displayItems);

displayItems();
