const TEACHER_PASSWORD = "Kavya@2026";

const PROJECT_TOPICS = ["Study of College Library Automation System",
                        " Digital Library Management System",
			" RFID-Based Library Management System",
			" College ERP System Survey",
			" Hospital ERP System ",
			" School ERP Management System",
			" Medical Store Inventory System",
			" Hardware Store Inventory Management System",
			" Hostel Management System",
			" Restaurant Management System",
			" Gym Management System",
			" Vehicle Service Center Management System",
			" Campus Placement Management System",
			" Online Examination Management System",
			" Banking Management System",
			" Hotel Reservation and Inventory Management System",
			" Agricultural Inventory and Sales Management System"]; 


let teams = [];

/* Generate Teams */
function generateTeams()
{
    let students =
        document.getElementById("studentList")
        .value
        .split("\n")
        .map(line =>
        {
            let parts = line.split(",");

            return {
                usn: parts[0]?.trim(),
                name: parts[1]?.trim()
            };
        })
        .filter(student =>
            student.usn && student.name
        );

    if(students.length === 0)
    {
        alert("Please enter student details.");
        return;
    }

    shuffle(students);

    teams = [];

	let topics = [...PROJECT_TOPICS];

	shuffle(topics);

	for(let i = 0; i < students.length; i += 4)
	{
   		 teams.push({
        	members: students.slice(i, i + 4),
        	topic: topics[Math.floor(i / 4)]
    	});
}

    localStorage.setItem("teams", JSON.stringify(teams));

    displayTeams();

    alert("Teams Generated Successfully!");
}

/* Shuffle Students */
function shuffle(array)
{
    for(let i = array.length - 1; i > 0; i--)
    {
        let j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] =
        [array[j], array[i]];
    }
}

/* Student Search by USN */
function findTeam()
{
    let usn =
        document.getElementById("searchName")
        .value
        .trim()
        .toLowerCase();

    let savedTeams =
        JSON.parse(localStorage.getItem("teams"));

    if(!savedTeams)
    {
        document.getElementById("result").innerHTML =
            "<h3>No teams generated yet.</h3>";
        return;
    }

    for(let i = 0; i < savedTeams.length; i++)
    {
        let team = savedTeams[i];

        let found =
            team.members.some(member =>
                member.usn.toLowerCase() === usn
            );

        if(found)
        {
            document.getElementById("result").innerHTML =
            `
            <h3>🎯 Your Team: Team ${i + 1}</h3>

            <h3>📌 Assigned Topic</h3>
            <p><b>${team.topic}</b></p>

            <h4>Team Members</h4>

            <ul>
                ${
                    team.members.map(member =>
                    `<li>${member.usn} - ${member.name}</li>`)
                    .join("")
                }
            </ul>
            `;

            return;
        }
    }

    document.getElementById("result").innerHTML =
        "<h3>❌ USN not found</h3>";
}

/* Display Teams for Teacher */
function displayTeams()
{
    let output = "";

    teams.forEach((team, index) =>
    {
        output +=
        `
        <div class="team-card">

            <h3>Team ${index + 1}</h3>

            <h4>📌 Topic: ${team.topic}</h4>

            <ul>
                ${
                    team.members.map(member =>
                    `<li>${member.usn} - ${member.name}</li>`)
                    .join("")
                }
            </ul>

        </div>
        `;
    });

    document.getElementById("teamDisplay").innerHTML = output;
}

/* Teacher Dashboard */
function showTeacher()
{
    let password = prompt("Enter Faculty Password");

    if(password === TEACHER_PASSWORD)
    {
        document.getElementById("teacherSection")
            .style.display = "block";

        document.getElementById("studentSection")
            .style.display = "none";
    }
    else
    {
        alert("Incorrect Password");
    }
}

/* Student Dashboard */
function showStudent()
{
    document.getElementById("teacherSection")
        .style.display = "none";

    document.getElementById("studentSection")
        .style.display = "block";
}

function downloadExcel()
{
    let savedTeams =
        JSON.parse(localStorage.getItem("teams"));

    if(!savedTeams || savedTeams.length === 0)
    {
        alert("Generate teams first.");
        return;
    }

    let excelData = [];

    savedTeams.forEach((team, index) =>
    {
        team.members.forEach(member =>
        {
            excelData.push({
                "Team No": index + 1,
                "Project Topic": team.topic,
                "USN": member.usn,
                "Name": member.name
            });
        });
    });

    let worksheet =
        XLSX.utils.json_to_sheet(excelData);

    let workbook =
        XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Teams"
    );

    XLSX.writeFile(
        workbook,
        "TeamAllocation.xlsx"
    );
}

/* Default Screen */
showStudent();