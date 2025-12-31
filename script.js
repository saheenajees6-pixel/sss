let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = -1;

function register() {
  let user = {
    name: name.value,
    email: email.value,
    password: password.value,
    gender: gender.value,
    course: course.value,
    institution: institution.value,
    location: location.value,
    address: address.value
  };

  if (editIndex === -1) {
    users.push(user);
  } else {
    users[editIndex] = user;
    editIndex = -1;
  }

  localStorage.setItem("users", JSON.stringify(users));
  clearForm();
  displayUsers();
}

function displayUsers() {
  userTable.innerHTML = "";
  users.forEach((u, i) => {
    userTable.innerHTML += `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.gender}</td>
        <td>${u.course}</td>
        <td>${u.institution}</td>
        <td>${u.location}</td>
        <td>${u.address}</td>
        <td>
          <button onclick="editUser(${i})">Edit</button>
          <button onclick="deleteUser(${i})">Delete</button>
        </td>
      </tr>`;
  });
}

function editUser(i) {
  let u = users[i];
  name.value = u.name;
  email.value = u.email;
  password.value = u.password;
  gender.value = u.gender;
  course.value = u.course;
  institution.value = u.institution;
  location.value = u.location;
  address.value = u.address;
  editIndex = i;
}

function deleteUser(i) {
  users.splice(i, 1);
  localStorage.setItem("users", JSON.stringify(users));
  displayUsers();
}

function clearForm() {
  document.querySelectorAll("input, textarea, select")
    .forEach(e => e.value = "");
}

displayUsers();