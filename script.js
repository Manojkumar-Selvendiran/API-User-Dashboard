//Assign the api
const api_URL = "https://dummyjson.com/users";

const userList = document.getElementById("userList");
const searchInput = document.getElementById("searchInput");
const status = document.getElementById("status");

let usersData = [];

//Fetch user data from API
async function fetchUsers() {
  try {
    const response = await fetch(api_URL);
    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }
    const data = await response.json();

    usersData = data.users;

    displayUsers(usersData);
    status.textContent = "";

  } catch (error) {
    status.textContent = error.message;
  }
}
fetchUsers();

//Display User cards dynamically
function displayUsers(users) {
  userList.innerHTML = "";

  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${user.firstName} ${user.lastName}</h3>
      <p>Email: ${user.email}</p>
      <p>Phone: ${user.phone}</p>
      <p>Age: ${user.age}</p>`;
    userList.appendChild(card);
  });
}

//Filter users based on search input
searchInput.addEventListener("input", handleSearch);
function handleSearch() {
  const value = searchInput.value.toLowerCase();

  const filtered = usersData.filter(user =>
    user.firstName.toLowerCase().includes(value) ||
    user.lastName.toLowerCase().includes(value) ||
    user.email.toLowerCase().includes(value)
  );
  displayUsers(filtered);
}