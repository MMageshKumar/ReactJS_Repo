
// Pop-up
var overlay = document.getElementById("overlayId");
        var popUp = document.querySelector(".pop-up")
        var addNewButton = document.querySelector(".ai")
        
        addNewButton.addEventListener("click", function () {
            overlay.style.display = "block";
            popUp.style.display = "block";
        });

        // Cancel button
var cancelButton = document.getElementById("cancelButton");
cancelButton.addEventListener("click", function (event) {
    event.preventDefault();
    overlay.style.display = "none";
    popUp.style.display = "none";
});

//Add button to Add values
var Container = document.querySelector(".All-Containers")
var TitleValue = document.getElementById("TitleId");
var SubTitleValue = document.getElementById("SubTitleId");
var TextAreaId = document.getElementById("textAreaId");
var AddButtonId = document.getElementById("addButtonId");

AddButtonId.addEventListener("click", function (event) {
    event.preventDefault();
    overlay.style.display = "none";
    popUp.style.display = "none";

    var div = document.createElement("div");
    div.setAttribute("class", "container");
    div.innerHTML = `<h2>${TitleValue.value}</h4>
    <h4>${SubTitleValue.value}</h4>
    <p>${TextAreaId.value}</p>
    <button onclick="DeleteButtonS(event)" class="deleteButton">Delete</button>`;

    Container.append(div); // It will add those inside the All Container div

});

    // Delete button
    // var DeleteButton = document.querySelector(".deleteButton")
    // DeleteButton.addEventListener("click", function (event) {
    //     event.preventDefault();
    //     event.target.parentElement.remove();
    // })

function DeleteButtonS(event) {
    event.preventDefault();
    event.target.parentElement.remove();
}