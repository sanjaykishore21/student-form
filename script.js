var studentname = document.getElementById("name");
var studentage = document.getElementById("age");
var studentcourse = document.getElementById("course");
var studentemail = document.getElementById("email");
var table = document.getElementById("tableBody");

function addStudent() {
  var name = studentname.value;
  var age = studentage.value;
  var course = studentcourse.value;

  var genderElement = document.querySelector("input[name='gender']:checked");
  var gender = genderElement ? genderElement.value : "";

  var email = studentemail.value;

  if (name === "" || age === "" || course === "" || email === "") {
    alert("Please fill all fields");
    return;
  }

  var newRow = table.insertRow();

  newRow.insertCell(0).innerHTML = name;
  newRow.insertCell(1).innerHTML = age;
  newRow.insertCell(2).innerHTML = course;
  newRow.insertCell(3).innerHTML = gender;
  newRow.insertCell(4).innerHTML = email;
  newRow.insertCell(5).innerHTML =
    "<button onclick='deleteRow(this)'>Delete</button>";

  // clear inputs
  studentname.value = "";
  studentage.value = "";
  studentcourse.value = "";
  studentemail.value = "";

  if (genderElement) {
    genderElement.checked = false;
    }

function deleteRow(button) {
  var row = button.parentNode.parentNode;
  row.remove();
}

}
