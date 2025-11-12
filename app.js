let todoList = [{
        text: "Learn HTML"
    },
    {
        text: "Learn CSS"
    },
    {
        text: "Learn JavaScript"
    }
];

let itemElement = document.getElementById("todoItemsContainer");
itemElement.textContent = "";

// Loop through todoList
for (let listItem of todoList) {
    // Create li
    let listItemElement = document.createElement("li");
    listItemElement.classList.add(
        "text-[#0369a1]", "rounded", "border", "border-solid",
        "border-blue-500", "m-6", "p-6", "font-bold", "list-none",
        "flex", "items-center", "gap-4"
    );

    // Create image (delete icon)
    let imgElement = document.createElement("img");
    imgElement.src =
        "https://s3.ap-south-1.amazonaws.com/new-assets.ccbp.in/frontend/loading-data/niat_dynamic_webapps/niat_coding_questions/objects_todo_list_delete_new.png";
    imgElement.classList.add("h-8", "cursor-pointer");

    // Create span for text
    let spanElement = document.createElement("span");
    spanElement.textContent = listItem.text;

    // Append image first, then text
    listItemElement.appendChild(imgElement);
    listItemElement.appendChild(spanElement);

    // Add li to container
    itemElement.appendChild(listItemElement);
}


// let todoList = [{
//         text: "Learn HTML",
//     },
//     {
//         text: "Learn CSS",
//     },
//     {
//         text: "Learn JavaScript",
//     },
// ];


// let itemElement = document.getElementById("todoItemsContainer");
// itemElement.textContent = "";


// for (let listItem of todoList) {
//     let imgElement = document.createElement("img");
//     imgElement.src = "https://s3.ap-south-1.amazonaws.com/new-assets.ccbp.in/frontend/loading-data/niat_dynamic_webapps/niat_coding_questions/objects_todo_list_delete_new.png";
//     imgElement.classList.add("h-10");
//     let listItemElement = document.createElement("li");
//     let spanElement = document.createElement("span");

//     spanElement.textContent = listItem.text;

//     listItemElement.textContent = listItem.text;
//     listItemElement.classList.add("text-[#0369a1]", "rounded", "borde", "border-solid", "border-2", "border-blue-500", "m-6", "p-6", "font-bold", "list-disc");
//     listItemElement.appendChild(imgElement);
//     itemElement.appendChild(listItemElement);

//         itemElement.appendChild(listItemElement);


// }
