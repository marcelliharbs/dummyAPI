//MÉTODO GET
const btnGet = document.getElementById('getEmployees');

const clickHandler = async () => {
    try {
        const response = await fetch(`https://dummy.restapiexample.com/api/v1/employees`);
        const data = await response.json();

        if(!response.ok) {
            console.log(data.description);
            return;
        }

        const tableBody = document.getElementById('tbody');
        tableBody.innerHTML = "";

        data.data.forEach(employee => {
            const name = employee.employee_name;
            const salary = employee.employee_salary;
            const age = employee.employee_age;
            const id = employee.id;

            const row = `<tr>
            <td>${name}</td>
            <td>$ ${salary}</td>
            <td>${age}</td>
            <td>${id}</td>
            <td>
                <button class="actions delete"><i class='bx bx-trash'></i></button>
                <button class="actions edit"><i class='bx bx-edit' ></i></button>
            </td>
            </tr>`

            tableBody.innerHTML += row;

            atualizaBotoesEdit();
            atualizaBotoesDelete();
        });

    console.log(data.data[2].first_name);

    }
    catch(error) {
        console.log(error);
    }
}

btnGet.addEventListener('click', clickHandler);


//MÉTODO POST
const btnSubmit = document.getElementById('btnSubmit');

btnSubmit.addEventListener('click', async function(event) {
    event.preventDefault();
    let campoVazio = verificaInputsForm();
    if (campoVazio === true) {
        document.getElementById('alertModal').style.display = 'block';
        document.getElementById('btnClose').addEventListener('click', function() {
            document.getElementById('alertModal').style.display = 'none';
        })
        document.getElementById('btnFecharModalAlert').addEventListener('click', function() {
            document.getElementById('alertModal').style.display = 'none';
        })
        return;
    }

    const nameInput = document.getElementById('nameInput');
    const salaryInput = document.getElementById('salaryInput');
    const ageInput = document.getElementById('ageInput');

    const newEmployee = {
        name: nameInput.value,
        salary: salaryInput.value,
        age: ageInput.value,
    };

    try {
        const response = await fetch('https://dummy.restapiexample.com/api/v1/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newEmployee)
        });
        const data = await response.json();

        if (!response.ok) {
            console.log(data.description);
            return;
        }

        console.log(data);

        const row = `<tr>
        <td>${nameInput.value}</td>
        <td>$ ${salaryInput.value}</td>
        <td>${ageInput.value}</td>
        <td>${data.data.id}</td>
        <td>
            <button class="actions delete"><i class='bx bx-trash'></i></button>
            <button class="actions edit"><i class='bx bx-edit' ></i></button>
        </td>
        </tr>`

        const tableBody = document.getElementById('tbody');

        tableBody.innerHTML += row;

        newEmployee.id = data.data.id;
        salvarEmployeesLocalStorage(newEmployee);

        atualizaBotoesEdit();
        atualizaBotoesDelete();

        nameInput.value = "";
        salaryInput.value = "";
        ageInput.value = "";

    } catch (error) {
        console.log(error);
    }
});


//MÉTODO PUT
function atualizaBotoesEdit() {
    const editButtons = document.querySelectorAll('.actions.edit');
    editButtons.forEach(button => {
        button.addEventListener('click', editEmployee);
    });
}

document.querySelectorAll('.actions.edit').forEach(btn => {
    btn.addEventListener('click', editEmployee);
});    

function editEmployee(event) {

    const row = event.target.closest('tr');

    const name = row.querySelector('td:nth-child(1)').textContent;
    const salary = row.querySelector('td:nth-child(2)').textContent;
    const age = row.querySelector('td:nth-child(3)').textContent;
    const id = row.querySelector('td:nth-child(4)').textContent;

    nameInput = document.getElementById('editNameInput');
    salaryInput = document.getElementById('editSalaryInput');
    ageInput = document.getElementById('editAgeInput');

    nameInput.value = name;
    salaryInput.value = salary;
    ageInput.value = age;

    document.getElementById('editModal').style.display = 'block';


    const btnFechar = document.getElementById('btnFecharModal');
    btnFechar.addEventListener('click', function(){
        document.getElementById('editModal').style.display = 'none';
    });

    const btnSave = document.getElementById('btnSave');

    btnSave.addEventListener('click', async function(event){

        event.preventDefault();

        let campoVazio = verificaInputsModal();
        if (campoVazio === true) {
            document.getElementById('alertModal').style.display = 'block';
            document.getElementById('btnClose').addEventListener('click', function() {
                document.getElementById('alertModal').style.display = 'none';
            })
            document.getElementById('btnFecharModalAlert').addEventListener('click', function() {
                document.getElementById('alertModal').style.display = 'none';
            })
            return;
        }

        const updatedEmployee = {
            name: nameInput.value,
            salary: salaryInput.value,
            age: ageInput.value,
        }; 

        try {
            const response = await fetch(`https://dummy.restapiexample.com/api/v1/update/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedEmployee)
            });

            const data = await response.json();

            if (!response.ok) {
                console.log(data.description);
                return;
            }

            row.querySelector('td:nth-child(1)').textContent = updatedEmployee.name;
            row.querySelector('td:nth-child(2)').textContent = updatedEmployee.salary;
            row.querySelector('td:nth-child(3)').textContent = updatedEmployee.age;

            document.getElementById('editModal').style.display = 'none';

            console.log(data);
        }
        catch (error) {
            console.log(error);
        }
    });

    event.preventDefault();

    console.log(id);

}


//MÉTODO DELETE 
function atualizaBotoesDelete() {
    const deleteButtons = document.querySelectorAll('.actions.delete');
    deleteButtons.forEach(button => {
        button.addEventListener('click', deleteEmployee);
    });
}

document.querySelectorAll('.actions.delete').forEach(btn => {
    btn.addEventListener('click', deleteEmployee);
});

function deleteEmployee(event) {
    const row = event.target.closest('tr');

    const name = row.querySelector('td:nth-child(1)').textContent;
    const id = row.querySelector('td:nth-child(4)').textContent;

    console.log(id);

    const nameP = document.getElementById('employeeName');

    nameP.textContent = name;

    document.getElementById('deleteModal').style.display = 'block';

    const btnFechar = document.getElementById('btnFecharModalDel');
    btnFechar.addEventListener('click', function(){
        document.getElementById('deleteModal').style.display = 'none';
    });
    const btnCancelar = document.getElementById('btnCancel');
    btnCancelar.addEventListener('click', function() {
        document.getElementById('deleteModal').style.display = 'none';
    })

    btnDelete = document.getElementById('btnDelete');

    btnDelete.addEventListener('click', async function(event){

        event.preventDefault();

        try {
            const response = await fetch(`https://dummy.restapiexample.com/api/v1/delete/${id}`, {
                method: 'DELETE'
            });

            const data = await response.json();

            if (!response.ok) {
                console.log(data.description);
                return;
            }

            console.log(data);

            let employees = JSON.parse(localStorage.getItem('employees') || "[]");
            employees = employees.filter(employee => employee.id !== parseInt(id));
            localStorage.setItem('employees', JSON.stringify(employees));

            row.remove();

            document.getElementById('deleteModal').style.display = 'none';

        }
        catch (error) {
            console.log(error);
        }

        btnCancel = document.getElementById('btnCancel');
        btnCancel.addEventListener('click', function() {
            document.getElementById('deleteModal').style.display = 'none';
        })

    })
}

//MÉTODO GET by ID
const btnSearch = document.getElementById('searchBtn');
btnSearch.addEventListener('click', async function(event){
    event.preventDefault();

    const idSearch = document.getElementById('searchEmployee').value;

    try {
        const response = await fetch(`https://dummy.restapiexample.com/api/v1/employee/${idSearch}`);
        const data = await response.json();

        if(!response.ok) {
            console.log(data.description);
            return;
        }

        const tableBody = document.getElementById('tbody');
        tableBody.innerHTML = "";

        const employee = {
            employee_name: data.data.employee_name,
            employee_salary: data.data.employee_salary,
            employee_age: data.data.employee_age,
            id: data.data.id
        };

        const row = `<tr>
            <td>${employee.employee_name}</td>
            <td>$ ${employee.employee_salary}</td>
            <td>${employee.employee_age}</td>
            <td>${employee.id}</td>
            <td>
                <button class="actions delete"><i class='bx bx-trash'></i></button>
                <button class="actions edit"><i class='bx bx-edit'></i></button>
            </td>
        </tr>`;

            tableBody.innerHTML += row;

            salvarUltimoFuncionario(employee);

            atualizaBotoesEdit();
            atualizaBotoesDelete();

            console.log(data);

    }
    catch (error) {
        console.log(error);
    }
})

//modo escuro, modo claro, cookies
document.addEventListener('DOMContentLoaded', () => {
    const themeSwitch = document.querySelector('.switch input');

    themeSwitch.addEventListener('change', () => {
        document.body.classList.toggle('light-theme', themeSwitch.checked);
    });
});

function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    const cname = name + "=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const ca = decodedCookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(cname) == 0) {
            return c.substring(cname.length, c.length);
        }
    }
    return "";
}

document.addEventListener('DOMContentLoaded', () => {
    const themeSwitch = document.querySelector('.switch input');

    const currentTheme = getCookie("theme");
    if (currentTheme === "light") {
        document.body.classList.add('light-theme');
        themeSwitch.checked = true;
    } else {
        document.body.classList.remove('light-theme');
        themeSwitch.checked = false;
    }

    themeSwitch.addEventListener('change', () => {
        if (themeSwitch.checked) {
            document.body.classList.add('light-theme');
            setCookie("theme", "light", 30);
        } else {
            document.body.classList.remove('light-theme');
            setCookie("theme", "dark", 30);
        }
    });
});

//função verificando se inputs form estão vazios
function verificaInputsForm() {
    const containerForm = document.getElementById('formCreate');
    const inputs = containerForm.querySelectorAll('input');

    let campoVazio = false;

    inputs.forEach(input => {
        if (input.value === "") {
            campoVazio = true;
        }
    });

    if (campoVazio === true) {
        return true;
    } else {
        return false;
    }

}

//função verificando se inputs modal estão vazios
function verificaInputsModal() {
    const containerModal = document.querySelector('.modal');
    const inputs = containerModal.querySelectorAll('input');

    let campoVazio = false;

    inputs.forEach(input => {
        if (input.value === "") {
            campoVazio = true;
        }
    });

    if (campoVazio === true) {
        return true;
    } else {
        return false;
    }

}

//localStorage
const salvarEmployeesLocalStorage = (newEmployee) => {
    let storedEmployees = localStorage.getItem('employees');
    let employees = storedEmployees ? JSON.parse(storedEmployees) : [];
    if (!Array.isArray(employees)) {
        employees = [];
    }
    employees.push(newEmployee);
    localStorage.setItem('employees', JSON.stringify(employees));
};

const popularTabelaLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'));
        const tableBody = document.getElementById('tbody');
        tableBody.innerHTML = "";

        employees.forEach(employee => {
            const row = `<tr>
            <td>${employee.name}</td>
            <td>$ ${employee.salary}</td>
            <td>${employee.age}</td>
            <td>${employee.id}</td>
            <td>
                <button class="actions delete"><i class='bx bx-trash'></i></button>
                <button class="actions edit"><i class='bx bx-edit'></i></button>
            </td>
            </tr>`;

            atualizaBotoesEdit();
            atualizaBotoesDelete();

            tableBody.innerHTML += row;
        });

};

function verificaLocalStorage () {
    const employees = JSON.parse(localStorage.getItem('employees') || "[]");

    if(employees.length > 0) {
        popularTabelaLocalStorage();
    } else {
        console.log("Nenhum funcionário foi encontrado");
        console.log(localStorage.employees);
    }
};

window.addEventListener('DOMContentLoaded', function() {
    verificaLocalStorage();
    atualizaBotoesEdit();
    atualizaBotoesDelete();
});

//session storage
function salvarUltimoFuncionario(employee) {
    sessionStorage.setItem("lastSearchedEmployee", JSON.stringify(employee));
}
