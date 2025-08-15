let search = document.querySelector('.search-container'); // Form tag(seach-container) : To take "username as input", from the user
let empMsg = document.querySelector(".empty-msg");
let noUser = document.querySelector(".user-notfound");

// Show User Details Function
let showUser = (data) => {
    let {name, id, public_repos, repos_url, twitter_username, updated_at} = data; // Extracting keys from Obj To display inside the div

    let oldDiv = document.querySelector(".user-details");
    if (oldDiv) oldDiv.remove();

    let userDiv = document.createElement("div");
    userDiv.classList.add("user-details"); // for identifying it later
    // Styling of UserInfo CoSntainer
    userDiv.style.maxWidth = "450px";
    userDiv.style.margin = "50px auto";
    userDiv.style.padding = "10px";
    userDiv.style.background = "rgba(255, 255, 255, 0.9)";
    userDiv.style.borderRadius = "12px";
    userDiv.style.boxShadow = "0px 4px 15px rgba(0, 0, 0, 0.08)"
    userDiv.style.maxHeight = "388px";

    userDiv.innerHTML = `
        <h2 style="text-align: center;">UserName: ${name}</h2>
        <p><strong>ID:</strong> ${id}</p>
        <p><strong>Public Repos:</strong> ${public_repos}</p>
        <p><strong>Repos URL:</strong> <a href="${data.repos_url}" target="_blank">${repos_url}</a></p>
        <p><strong>Twitter:</strong> ${twitter_username || "Not provided"}</p>
        <p><strong>Last Updated:</strong> ${new Date(updated_at).toLocaleString()}</p>
    `;
    document.querySelector("body").appendChild(userDiv); //Inserting Div inside Body to show Datils 
}
// Show User Public Repos
let showRepos = (repos) => {
    let oldRepoDiv = document.querySelector(".repos-list");
    if (oldRepoDiv) oldRepoDiv.remove();

    let repoDiv = document.createElement("div");
    repoDiv.classList.add("repos-list");
    repoDiv.style.maxWidth = "450px";
    repoDiv.style.margin = "20px auto";
    repoDiv.style.padding = "15px";
    repoDiv.style.background = "rgba(255, 255, 255, 0.9)";
    repoDiv.style.borderRadius = "12px";
    repoDiv.style.boxShadow = "0px 4px 15px rgba(0, 0, 0, 0.08)";

    repoDiv.innerHTML = `<h3 style="text-align:center;">Public Repositories</h3>`;
    // If there,s no repo it will show "No repository".
    if (repos.length === 0) {
        repoDiv.innerHTML += `<p style="text-align:center;">No public repositories found.</p>`;
    } 
    else { // inside else => Function to show user repos...
        let ul = document.createElement("ul");
        ul.style.listStyle = "none";
        ul.style.padding = "0";

        repos.forEach(repo => {
            let li = document.createElement("li");
            li.style.padding = "8px";
            li.style.borderBottom = "1px solid #ddd";

            li.innerHTML = `
                <a href="${repo.html_url}" target="_blank" style="color:#0366d6; text-decoration:none; font-weight:bold;">
                    ${repo.name}
                </a>
                <p style="font-size:14px; color:#555;">${repo.description || "No description"}</p>
            `;
            ul.appendChild(li);
        });
        repoDiv.appendChild(ul);
    }
    document.querySelector("body").appendChild(repoDiv);
};
// Function to Show User Not Found/Exist.
let userNotFound = () => {
    noUser.classList.remove("hide");
}
// Fething User Details
let searchUser = async (userName) => {
    empMsg.classList.add("hide");
    noUser.classList.add("hide");
    try {
        let res = await fetch(`https://api.github.com/users/${userName}`);
        let data = await res.json();
        console.log(data);
        if(!res.ok) {
            userNotFound(); // call function to display on screen that user not found
        } else {
            showUser(data); // call function to show User Info if Name is correct
            
            // Fetch User public repos
            let repoRes = await fetch(`https://api.github.com/users/${userName}/repos`);
            let repos = await repoRes.json();
            showRepos(repos);
        }
    }
    catch (error){
        alert("Oops...Something went wrong plz try again later.");
    }
}
// Function To show Empty Input
let emptyInput = () => {
    empMsg.classList.remove("hide");
    noUser.classList.add("hide");
}
// Adding EventListener To the form
search.addEventListener('submit' , (e) => {
    e.preventDefault();
    let userName = document.querySelector('#username').value.trim();
    if (!userName) {
        emptyInput();
        return;
    }
    searchUser(userName); //Calling Function to Fetch user Details
});