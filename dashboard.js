const complaints = JSON.parse(localStorage.getItem("complaints") || "[]");
const tableBody = document.getElementById("complaintTB");
const emptyMessage = document.getElementById("emptyMessage");

function displayComplaints() {
    tableBody.innerHTML = "";
    if (complaints.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }
    emptyMessage.style.display = "none";
    complaints.forEach(function(complaint) {
        const row = document.createElement("tr");
        let badgeClass;
        if (complaint.status === "Pending") {
            badgeClass = "bg-warning text-dark";
        }
        else if (complaint.status === "In Progress") {
            badgeClass = "bg-primary";
        }
        else {
            badgeClass = "bg-success";
        }
        row.innerHTML = 
                            `<td>${complaint.id}</td>
                            <td>${escapeHTML(complaint.name)}</td>
                            <td>${escapeHTML(complaint.category)}</td>
                            <td>${escapeHTML(complaint.location)}</td>
                            <td>${escapeHTML(complaint.date)}</td>
                            <td>
                                <span class="badge ${badgeClass}">
                                    ${escapeHTML(complaint.status)}
                                </span>
                            </td>`;
        tableBody.appendChild(row);
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return entities[char];
    });
}

displayComplaints();