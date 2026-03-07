const loadLabelBadge = (arr) => {
    const labelBadge = arr.map(item => `<span class="text-xl badge badge-soft p-3 rounded-full ${item === "bug" ? "badge-error" : item === "help wanted" ? "badge-warning" : item === "enhancement" ? "badge-success" : "badge-ghost"}">${item === "bug" ? `<i class="fa-solid fa-bug"></i>` : item === "help wanted" ? `<i class="fa-regular fa-life-ring"></i>` : item === "enhancement" ? `` : ``} ${item}</span>`);
    // console.log(labelBadge);
    return labelBadge.join(" ");
}
// document.querySelector('.btn').addEventListener('click', () => {
//     document.querySelectorAll('.btn').forEach(item => item.classList.remove("btn-primary", "btn-active"));
//     document.querySelector('.btn').classList.add("btn-primary", "btn-active");
// })

const manageBtnActive = (id) => {
    document.querySelectorAll('.btn').forEach(item => item.classList.remove("btn-primary", "btn-active"));
    document.getElementById(id).classList.add("btn-primary", "btn-active");

    //If there any value remain on search input field, when user click all,open,closed button then searchInput value should be empty. So that, user will not be confused
    searchInput.value = "";
}
const manageSpinner = (status) => {
    if (status) {
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("all-issues").classList.add("hidden");
    } else {
        document.getElementById("spinner").classList.add("hidden");
        document.getElementById("all-issues").classList.remove("hidden");
    }
}
const modal = async (id) => {
    const url = `https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`;
    const response = await fetch(url);
    const json = await response.json();
    
    const modalDetails = document.getElementById("modal-details");
    modalDetails.innerHTML = 
    `
            <h1 class="text-3xl font-bold">${json.data.title}</h1>
            <div>
                <span class="text-white badge ${json.data.status === 'open' ? "bg-green-600" : "bg-purple-600"}">${json.data.status === 'open' ? "Opened" : "Closed"}</span> • <span class="text-[#64748B]">${json.data.status === 'open' ? "Opened" : "Closed"} by ${json.data.assignee}</span> • <span class="text-[#64748B]">${json.data.updatedAt.slice(0,10)}</span>
            </div>
            <div class="">
                    ${loadLabelBadge(json.data.labels)}
            </div>
            <p class="text-[#64748B] text-lg line-clamp-2">${json.data.description}</p>
            <div class="flex gap-32 bg-base-200 p-5 rounded-lg">
                <div>
                    <p class="text-[#64748B]">Assignee:</p>
                    <p class="text-xl font-semibold">${json.data.assignee}</p>
                </div>
                <div>
                    <p class="text-[#64748B]">Priority:</p>
                    <p class="text-xl badge badge-soft p-3 rounded-full ${json.data.priority === "high" ? "badge-error" : json.data.priority === "medium" ? "badge-warning" : "badge-ghost"}">${json.data.priority.toUpperCase()}</p>
                </div>
            </div>
    `;
    my_modal_5.showModal();
}

let allArr = [];
let openArr = [];
let closedArr = [];

const loadIssues = async () => {
    manageSpinner(true);
    const response = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues");

    const json = await response.json();

    allArr = json.data;
    openArr = json.data.filter(item => item.status === 'open');
    closedArr = json.data.filter(item => item.status === 'closed');

    displayIssues(json.data);
    manageSpinner(false);
}
const displayIssues = (issues) => {
    // manageSpinner(true);
    document.getElementById("issue-number").innerText = issues.length;
    const allIssues = document.getElementById("all-issues");
    allIssues.innerHTML = "";

    issues.forEach(issue => {
        // console.log(issue);
        const issueCard = document.createElement("div");
        issueCard.className = `card bg-base-100 shadow-md p-5 space-y-5 border-t-5 ${issue.status === 'open' ? "border-green-600" : "border-purple-600"}`
        issueCard.innerHTML = 
                `<div class="flex justify-between">
                    <span><img src="${issue.status === 'open' ? "assets/Open-Status.png" : "assets/Closed- Status .png"}" alt=""></span>
                    <span class="text-xl badge badge-soft p-3 rounded-full ${issue.priority === "high" ? "badge-error" : issue.priority === "medium" ? "badge-warning" : "badge-ghost"}">${issue.priority.toUpperCase()}</span>
                </div>
                <h2 onclick="modal(${issue.id})" class="text-2xl font-semibold h-14 cursor-pointer">${issue.title}</h2>
                <p class="text-[#64748B] text-lg line-clamp-2">${issue.description}</p>
                <div class="">
                    ${loadLabelBadge(issue.labels)}
                </div>
                <hr class="text-black/15">
                <div class="text-[#64748B] space-y-1">
                    <p>#${issue.id} by ${issue.author}</p>
                    <p>${issue.createdAt.slice(0,10)}</p>
                </div>`;
        allIssues.append(issueCard);
    })

    // manageSpinner(false);
}

loadIssues();

//search related functionality
const searchInput = document.getElementById("search-input");
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        manageSpinner(true);
        const url = `https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${searchInput.value}`;
        fetch(url)
            .then(response => response.json())
            .then(json => displayIssues(json.data));

        document.querySelectorAll('.btn').forEach(item => item.classList.remove("btn-primary", "btn-active"));
        manageSpinner(false);
    }
})