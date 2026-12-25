
// Get HTML elements
const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const groceryList = document.getElementById("groceryList");
const emptyMessage = document.getElementById("emptyMessage");

// Load saved items from localStorage
let groceries = JSON.parse(localStorage.getItem("groceries")) || [];

// Display grocery items
function renderList() {
    groceryList.innerHTML = "";

    emptyMessage.style.display =
        groceries.length === 0 ? "block" : "none";

    groceries.forEach(function(item, index) {
        const li = document.createElement("li");

        const itemName = document.createElement("span");
        itemName.textContent = item;
        itemName.className = "item-name";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteItem(index);
        });

        li.appendChild(itemName);
        li.appendChild(deleteButton);

        groceryList.appendChild(li);
    });
}

// Add a new grocery item
function addItem() {
    const item = itemInput.value.trim();

    if (item === "") {
        alert("Please enter a grocery item!");
        return;
    }

    groceries.push(item);

    saveItems();

    itemInput.value = "";
    itemInput.focus();
}

// Delete a grocery item
function deleteItem(index) {
    groceries.splice(index, 1);

    saveItems();
}

// Save items in localStorage
function saveItems() {
    localStorage.setItem("groceries", JSON.stringify(groceries));
    renderList();
}

// Add button click event
addButton.addEventListener("click", addItem);

// Allow Enter key to add items
itemInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addItem();
    }
});

// Display saved items when page loads
renderList();
