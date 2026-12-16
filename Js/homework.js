let students = [
    { id: 1, name: "Jack", age: 20, gender: "Male" },
    { id: 2, name: "Moly", age: 21, gender: "Female" }
];

let editingId = null;
let nextId = 3;

const form = document.querySelector("#studentForm");
const nameInput = document.querySelector("#name");
const ageInput = document.querySelector("#age");
const genderInput = document.querySelector("#gender");
const submitButton = document.querySelector("#submitButton");
const previewId = document.querySelector("#previewId");
const previewName = document.querySelector("#previewName");
const previewAge = document.querySelector("#previewAge");
const previewGender = document.querySelector("#previewGender");
const updateButton = document.querySelector("#updateButton");
const leftTable = document.querySelector("#studentTableLeft");
const rightTable = document.querySelector("#studentTableRight");

function renderTable(tableBody) {
    tableBody.innerHTML = "";

    students.forEach((student) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.gender}</td>
            <td class="text-nowrap">
                <button class="btn btn-sm btn-success" type="button" data-action="edit" data-id="${student.id}" title="Edit" aria-label="Edit ${student.name}">Edit</button>
                <button class="btn btn-sm btn-danger" type="button" data-action="delete" data-id="${student.id}" title="Delete" aria-label="Delete ${student.name}">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function render() {
    renderTable(leftTable);
    renderTable(rightTable);
}

function startEdit(id) {
    const student = students.find((item) => item.id === id);
    if (!student) return;

    editingId = id;
    previewId.value = student.id;
    previewName.value = student.name;
    previewAge.value = student.age;
    previewGender.value = student.gender;
    previewName.disabled = false;
    previewAge.disabled = false;
    previewGender.disabled = false;
    updateButton.disabled = false;
}

function deleteStudent(id) {
    students = students.filter((student) => student.id !== id);

    if (editingId === id) {
        resetPreview();
    }

    render();
}

function resetPreview() {
    editingId = null;
    previewId.value = "";
    previewName.value = "";
    previewAge.value = "";
    previewGender.value = "";
    previewName.disabled = true;
    previewAge.disabled = true;
    previewGender.disabled = true;
    updateButton.disabled = true;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const age = Number(ageInput.value);
    const gender = genderInput.value;

    if (!name || !age || !gender) return;

    students.push({ id: nextId++, name, age, gender });
    form.reset();
    render();
});

updateButton.addEventListener("click", () => {
    if (editingId === null) return;

    const name = previewName.value.trim();
    const age = Number(previewAge.value);
    const gender = previewGender.value;
    if (!name || !age || !gender) return;

    students = students.map((student) =>
        student.id === editingId
            ? { ...student, name, age, gender }
            : student
    );

    resetPreview();
    render();
});

document.querySelectorAll("#studentTableLeft, #studentTableRight").forEach((tableBody) => {
    tableBody.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const id = Number(button.dataset.id);
        if (button.dataset.action === "edit") {
            startEdit(id);
        } else if (button.dataset.action === "delete") {
            deleteStudent(id);
        }
    });
});

render();