const addPatientButton = document.getElementById("addPatient");
const report = document.getElementById("report");
const patients = [];

function addPatient() {
    const name = document.getElementById("name").value.trim();
    const genderElement = document.querySelector('input[name="gender"]:checked');
    const age = Number(document.getElementById("age").value);
    const condition = document.getElementById("condition").value;

    if (name && genderElement && age && condition) {
        const gender = genderElement.value;
        patients.push({ name, gender, age, condition });
        resetForm();
        generateReport();
    } else {
        alert("Please fill in all fields.");
    }
}

function resetForm() {
    document.getElementById("name").value = "";
    const checkedGender = document.querySelector('input[name="gender"]:checked');
    if (checkedGender) checkedGender.checked = false;
    document.getElementById("age").value = "";
    document.getElementById("condition").value = "";
}

function generateReport() {
    const numPatients = patients.length;

    const conditionsCount = {
        Diabetes: 0,
        Thyroid: 0,
        "High Blood Pressure": 0,
    };

    const genderConditionsCount = {
        Male: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0,
        },
        Female: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0,
        },
    };

    for (const patient of patients) {
        conditionsCount[patient.condition]++;
        genderConditionsCount[patient.gender][patient.condition]++;
    }

    let reportHTML = `Number of patients: ${numPatients}<br><br>`;
    reportHTML += `Conditions Breakdown:<br>`;
    for (const condition in conditionsCount) {
        reportHTML += `${condition}: ${conditionsCount[condition]}<br>`;
    }

    reportHTML += `<br>Gender-Based Conditions:<br>`;
    for (const gender in genderConditionsCount) {
        reportHTML += `${gender}:<br>`;
        for (const condition in genderConditionsCount[gender]) {
            reportHTML += `&nbsp;&nbsp;${condition}: ${genderConditionsCount[gender][condition]}<br>`;
        }
    }

    report.innerHTML = reportHTML;
}

addPatientButton.addEventListener("click", addPatient);


function searchCondition() {
    const input = document.getElementById('conditionInput').value.trim().toLowerCase();
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '';

    fetch('health_analysis.json')
        .then(response => response.json())
        .then(data => {
            const condition = data.conditions.find(item => item.name.toLowerCase() === input);

            if (condition) {
                const symptoms = condition.symptoms.join(', ');
                const prevention = condition.prevention.join(', ');
                const treatment = condition.treatment;

                resultDiv.innerHTML = `<h2>${condition.name}</h2>`;
                resultDiv.innerHTML += `<img src="${condition.imagesrc}" alt="${condition.name}">`;
                resultDiv.innerHTML += `<p><strong>Symptoms:</strong> ${symptoms}</p>`;
                resultDiv.innerHTML += `<p><strong>Prevention:</strong> ${prevention}</p>`;
                resultDiv.innerHTML += `<p><strong>Treatment:</strong> ${treatment}</p>`;
            } else {
                resultDiv.innerHTML = 'Condition not found.';
            }
        })
        .catch(error => {
            console.error('Error', error);
            resultDiv.innerHTML = 'An error occurred while fetching data.';
        });
}

btnSearch.addEventListener('click', searchCondition);
