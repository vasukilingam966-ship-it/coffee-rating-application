
async function api(method, url, body) {
  const options = { method, headers: {} };

  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);

    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      data: { error: "Cannot reach the server. Is it running?" }
    };
  }
}

function errorText(data) {
  if (data && typeof data.error === "string") {
    return data.error;
  }

  if (data && data.errors && typeof data.errors === "object") {
    return Object.values(data.errors).join(" ");
  }

  return "Something went wrong. Please try again.";
}


// Coffee information and image paths
const coffeeDetails = {
  "Filter Kaapi": {
    description: "South Indian coffee with chicory, brewed in a steel filter and mixed with hot milk.",
    icon: "/static/icons/filter-kaapi.svg"
  },
  "Espresso": {
    description: "A small, strong shot made by pushing hot water through finely ground coffee.",
    icon: "/static/icons/espresso.svg"
  },
  "Cappuccino": {
    description: "Espresso with steamed milk and a thick layer of milk foam.",
    icon: "/static/icons/cappuccino.svg"
  },
  "Cold Brew": {
    description: "Coffee steeped in cold water for many hours: smooth and less bitter.",
    icon: "/static/icons/cold-brew.svg"
  },
  "Cafe Mocha": {
    description: "Espresso, chocolate and steamed milk.",
    icon: "/static/icons/cafe-mocha.svg"
  },
  "Iced Latte": {
    description: "Espresso and cold milk over ice.",
    icon: "/static/icons/iced-latte.svg"
  }
};


const list = document.getElementById("items");
const message = document.getElementById("message");

let items = [];


// Display coffee cards
function render() {
  const sorted = [...items].sort(
    (a, b) => b.votes - a.votes ||
      a.name.localeCompare(b.name)
  );

  list.replaceChildren();

  sorted.forEach((item, index) => {
    const li = document.createElement("li");

    if (index === 0 && item.votes > 0) {
      li.classList.add("leader");
    }

    const details = coffeeDetails[item.name];

    // Coffee image
    const img = document.createElement("img");
    img.src = details ? details.icon : "";
    img.alt = item.name;
    img.className = "coffee-icon";

    // Coffee name
    const name = document.createElement("h3");
    name.textContent = item.name;

    // Coffee description
    const description = document.createElement("p");
    description.textContent = details
      ? details.description
      : "";

    // Vote count
    const votes = document.createElement("p");
    votes.textContent = `Votes: ${item.votes}`;

    // Vote button
    const button = document.createElement("button");
    button.textContent = "Vote";
    button.addEventListener("click", () => vote(item.id));

    li.append(img, name, description, votes, button);

    list.appendChild(li);
  });
}


// GET API
async function loadItems() {
  message.textContent = "";

  const result = await api("GET", "/items");

  if (!result.ok) {
    message.textContent = errorText(result.data);
    return;
  }

  items = result.data;
  render();
}


// POST API
async function vote(id) {
  message.textContent = "";

  const result = await api("POST", `/items/${id}/vote`);

  if (!result.ok) {
    message.textContent = errorText(result.data);
    return;
  }

  items = items.map(item =>
    item.id === result.data.id ? result.data : item
  );

  render();
}


// Load coffee items
loadItems();
