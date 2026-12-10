const carddata = document.getElementById('card-data');  

// get parent element
const filterbutton = document.querySelector(".filters");

window.addEventListener("DOMContentLoaded", () => {
  // Prevent refetch if already stored
  loadStoredData();
  displayfilterButtons();
if (!localStorage.getItem("manager")) {
    fetch("data.json")
      .then(res => res.json())
      .then(data => {
        localStorage.setItem("manager", JSON.stringify(data));
        console.log("JSON stored in localStorage");
        loadStoredData();
        
      })
      .catch(err => console.error("JSON load error:", err));
  } else {
    console.log("JSON already exists in localStorage");
  }
});

// Swith toogle update
function updateToggle(idx,checked)
{
   const storedData = JSON.parse(localStorage.getItem("manager"));
    storedData[idx].isActive = checked;
    //console.log("updated")
    localStorage.setItem("manager", JSON.stringify(storedData));
    loadStoredData();
}


// delete data
function deletaData() {
  if (confirm("Are You Sure to Delete ?")) {
    const index = this.dataset.index;
    const storedData = JSON.parse(localStorage.getItem("manager")) || [];
    storedData.splice(index, 1);
    localStorage.setItem("manager", JSON.stringify(storedData));
    loadStoredData();
  }
}

function loadStoredData(data = null) {
  const storedData = data || JSON.parse(localStorage.getItem("manager")) || [];  
carddata.innerHTML = "";
storedData.forEach(function (data, index){
//console.log(data);
  carddata.innerHTML += `
                    <article class="card">
                    <div class="card-header">
                      <div class="icon pink"><img src="${data.logo}" alt="icon" class="card__icon" /></div>
                      <div class="content">
                        <h3>${data.name}</h3>
                        <p>${data.description}</p>
                      </div>
                    </div>

                    <div class="card-footer">
                      <button class="remove" data-index="${index}">Remove</button>
                      <label class="switch">
                        <input data-index="${index}" type="checkbox" id="toggle" ${data.isActive ? "checked" : ""}>
                        <span></span>
                      </label>
                    </div>
                  </article>
                    `;
   
});

const delButtons = document.querySelectorAll(".remove");
                    delButtons.forEach((btn) => {
                      btn.addEventListener("click", deletaData);
                    });  

                         
                    
                    
const switched = document.querySelectorAll(".switch input");
                          switched.forEach((input) => {
                            input.addEventListener("change", (e) =>{

                              const idx = e.target.getAttribute("data-index");
                              const checked = e.target.checked;
                              updateToggle(idx,checked)
                              //console.log(checked);
                            

                            });

  
});  



}



function displayfilterButtons() {

  const filterOptions = [
    { label: "All", value: "all" },
    { label: "Active", value: true },
    { label: "Inactive", value: false }
  ];

  const filterBtns = filterOptions
    .map(option => {
      return `
        <button data-id="${option.value}" class="filter-btn">
          ${option.label}
        </button>
      `;
    })
    .join("");

  filterbutton.innerHTML = filterBtns;

  const filter = filterbutton.querySelectorAll(".filter-btn");

  filter.forEach(function (btn) {
    btn.addEventListener("click", function (e) {

      let filterid = e.currentTarget.dataset.id;

      if (filterid === "true") filterid = true;
      if (filterid === "false") filterid = false;

      const storedData = JSON.parse(localStorage.getItem("manager")) || [];

      if (filterid === "all") {
        loadStoredData();
      } else {
        const filteredData = storedData.filter(function (item) {
          return item.isActive === filterid;
        });

        loadStoredData(filteredData);
      }
    });
  });







}