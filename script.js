

// Company name used in messages
const COMPANY_NAME = 'Aurora Technologies';

// ---- Contact form validation ----
function validateContactForm(){
  const name = document.getElementById('cname').value.trim();
  const email = document.getElementById('cemail').value.trim();
  const message = document.getElementById('cmessage').value.trim();

  if(!name || !email || !message){
    alert('Please fill in all contact fields.');
    return false; // prevent submit
  }

  alert(`Thank you for contacting ${COMPANY_NAME}!`);

  // reset form after successful submit
  document.getElementById('contactForm').reset();
  return false; // prevent actual form submission for demo
}

// ---- Employee management ----
let employees = [
  { name: 'Divya', age: 24, salary: 50000, department: 'HR' }
];

function renderEmployees(){
  const tbody = document.querySelector('#employeeTable tbody');
  tbody.innerHTML = '';
  employees.forEach((e, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i+1}</td>
      <td>${escapeHtml(e.name)}</td>
      <td>${e.age}</td>
      <td>${e.salary}</td>
      <td>${escapeHtml(e.department)}</td>
      <td>
        <button class="btn btn-sm btn-primary me-1" onclick="editEmployee(${i})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${i})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function addOrUpdateEmployee(event){
  event.preventDefault();
  const name = document.getElementById('empName').value.trim();
  const age = parseInt(document.getElementById('empAge').value, 10);
  const salary = parseFloat(document.getElementById('empSalary').value);
  const dept = document.getElementById('empDept').value.trim();
  const editIndex = parseInt(document.getElementById('editIndex').value, 10);

  if(!name || !age || !salary || !dept){
    alert('Please fill in all employee fields.');
    return false;
  }

  const employee = { name, age, salary, department: dept };

  if(editIndex >= 0){
    // update
    employees[editIndex] = employee;
    document.getElementById('empSubmit').textContent = 'Add Employee';
    document.getElementById('editIndex').value = -1;
  } else {
    // add
    employees.push(employee);
  }

  clearEmployeeForm();
  renderEmployees();
  return false;
}

function editEmployee(index){
  const e = employees[index];
  document.getElementById('empName').value = e.name;
  document.getElementById('empAge').value = e.age;
  document.getElementById('empSalary').value = e.salary;
  document.getElementById('empDept').value = e.department;
  document.getElementById('editIndex').value = index;
  document.getElementById('empSubmit').textContent = 'Update Employee';
}

function deleteEmployee(index){
  if(!confirm('Delete this employee?')) return;
  employees.splice(index,1);
  renderEmployees();
}

function clearEmployeeForm(){
  document.getElementById('employeeForm').reset();
  document.getElementById('editIndex').value = -1;
  document.getElementById('empSubmit').textContent = 'Add Employee';
}

// Small helper to prevent XSS when inserting values
function escapeHtml(str){
  return String(str).replace(/[&<>"]/g, function (s) {
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[s];
  });
}

// initialize
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  renderEmployees();
});

/* End of script.js */
