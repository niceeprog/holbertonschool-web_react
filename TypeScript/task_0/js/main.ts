interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

const studentsList: Student[] = [
  { firstName: "Jane", lastName: "Doe", age: 20, location: "Baku" },
  { firstName: "Alex", lastName: "Smith", age: 22, location: "London" },
];

const table = document.createElement("table");
table.style.borderCollapse = "collapse";
table.style.fontFamily = "sans-serif";
table.style.width = "100%";


const thead = table.createTHead();
const headerRow = thead.insertRow();
["First Name", "Location"].forEach((headerText) => {
  const th = document.createElement("th");
  th.textContent = headerText;
  th.style.borderBottom = "2px solid #ddd";
  th.style.padding = "8px";
  th.style.textAlign = "left";
  headerRow.appendChild(th);
});


const tbody = table.createTBody();
studentsList.forEach((student: Student) => {
  const row = tbody.insertRow();
  
  const nameCell = row.insertCell();
  const locationCell = row.insertCell();

  nameCell.textContent = student.firstName;
  locationCell.textContent = student.location;

  [nameCell, locationCell].forEach(cell => {
    cell.style.borderBottom = "1px solid #eee";
    cell.style.padding = "8px";
  });
});

document.body.appendChild(table);