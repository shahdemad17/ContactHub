
let btnAdd = document.getElementById("addContactBtn");
let searchInput = document.getElementById("searchInput");
let contactinfoInput = document.getElementById("contactInfo");
let TotalCardInput = document.getElementById("TotalCard");
let FavoriteCountInput = document.getElementById("FavoriteCount");
let EmergencyCountInput = document.getElementById("EmergencyCount");
let FavoriteBox = document.getElementById("FavBox");

let EmergencyBox = document.getElementById("EmergencyBox");

let nameInput = document.getElementById("nameInput");
let phoneInput = document.getElementById("phoneInput");
let emailInput = document.getElementById("emailInput");
let addressInput = document.getElementById("addressInput");
let favoriteCheck = document.getElementById("favoriteCheck");
let emergencyCheck = document.getElementById("emergencyCheck");
let saveContactBtn = document.getElementById("saveContactBtn");
let currentIndex = null;
let btnUpdate = document.getElementById("updateContactBtn");

let nameError = document.getElementById("nameError");
let phoneError = document.getElementById("phoneError");
let emailError = document.getElementById("emailError");



const nameRegex = /^[A-Za-zأ-ي\s]{3,}$/;
const phoneRegex = /^01[0-2,5][0-9]{8}$/;
const emailRegex = /^\S+@\S+\.\S+$/;


let ContactList = [];

if (localStorage.getItem("ContactList")) {
  ContactList = JSON.parse(localStorage.getItem("ContactList"));


}

displayContact();
displayFavorites();
displayEmergency();
updateTotalCount();
updateFavoriteCount();
updateEmergencyCount()



function saveToLocalStorage() {
  localStorage.setItem("ContactList", JSON.stringify(ContactList));
}




function addContact() {
  let groupSelect = document.getElementById("groupSelect").value;
  let contact = {
    name: nameInput.value.trim(),
    phone: phoneInput.value.trim(),
    email: emailInput.value.trim(),
    address: addressInput.value.trim(),
    isFavorite: favoriteCheck.checked,
    isEmergency: emergencyCheck.checked,
    group: groupSelect
  };

  ContactList.push(contact);
  console.log(ContactList);


  saveToLocalStorage();

  displayContact();
  displayFavorites();
  displayEmergency();
  updateTotalCount();
  updateFavoriteCount();
  updateEmergencyCount()
  ClearContact();


   Swal.fire({
    icon: 'success',
    title: 'Added!',
    text: 'Contact added successfully',
    confirmButtonColor: '#3085d6',
    timer: 1500,
    showConfirmButton: false
  }).then(() => {
    // ✅ هنا نغلق المودال تلقائي
    let modal = bootstrap.Modal.getInstance(document.getElementById("contactModal"));
    if(modal) modal.hide();
  });

}
saveContactBtn.addEventListener("click", saveHandler);




function displayContact() {

  contactinfoInput.innerHTML = "";

  //دا عملتها عشان و مفيش كارد
  if (ContactList.length === 0) {
    contactinfoInput.innerHTML = `
     <div class="w-100 d-flex flex-column justify-content-center align-items-center text-center d-lg-flex flex-lg-column  ">
    <div class="full d-flex justify-content-center align-items-center mb-1 mt-4 py-4">
      <div class="icon-full d-flex justify-content-center align-items-center rounded-4">
        <i class="fa-solid fa-address-book"></i>
      </div>
    </div>

    <h2>No contacts found</h2>
    <p>Click "Add Contact" to get started</p>
  </div>
    `;
    return;
  }

  //و دا لما يبقي فيه كارد
  for (let i = 0; i < ContactList.length; i++) {
    contactinfoInput.innerHTML += `
<div class="contact-card p-4 rounded-4 mb-4">
        <!-- Top section -->
<div class="d-flex gap-3">

  <!-- LEFT COLUMN -->
  <div class="d-flex flex-column gap-3">

    <!-- avatar + name + phone  -->
    <div class="d-flex align-items-start gap-2">

      <div class="avatar-big text-white d-flex align-items-center justify-content-center">
        ${ContactList[i].name.charAt(0).toUpperCase()}

         ${ContactList[i].isFavorite ? `
    <span class="fav-badge border border-3 border-white">
      <i class="fa-solid fa-star text-white"></i>
    </span>` : ""}

    <!-- ايقونة الطوارئ -->
    ${ContactList[i].isEmergency ? `
    <span class="emergency-badge border border-3 border-white">
      <i class="fa-solid fa-heart-pulse text-white"></i>
    </span>` : ""}
      </div>

      <div>
        <h5 class="name mb-1">${ContactList[i].name}</h5>

        <div class="d-flex align-items-center gap-2">
          <span class="icon-box blue">
            <i class="fa-solid fa-phone"></i>
          </span>
          <span class ="phone">${ContactList[i].phone}</span>
        </div>
      </div>

    </div>

    <!-- Email -->
      ${ContactList[i].email ? `
            <div class="d-flex align-items-center gap-2">
              <span class="icon-box purple">
                <i class="fa-solid fa-envelope"></i>
              </span>
              <span>${ContactList[i].email}</span>
            </div>` : ""}

    <!-- Location -->
    ${ContactList[i].address ? `
            <div class="d-flex align-items-center gap-2">
              <span class="icon-box green">
                <i class="fa-solid fa-location-dot"></i>
              </span>
              <span>${ContactList[i].address}</span>
            </div>` : ""}

    <!-- Tags -->
 <div class="d-flex gap-2">
 ${ContactList[i].group && ContactList[i].group !== "Select a group" ? `<span class="tag ${ContactList[i].group.toLowerCase()}">${ContactList[i].group}</span>` : ""}

  ${ContactList[i].isEmergency ? `<span class="tag emergency"><i class="fa-solid fa-heart-pulse me-2"></i>Emergency</span>` : ""}
</div>



  </div>
</div>
<!-- Bottom actions --> 
<div class="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
 <div class="d-flex gap-2">
  <button class="action-btn green" onclick="window.location.href='tel:${ContactList[i].phone}'">

  <i class="fa-solid fa-phone"></i>
</button> 
 <button class="action-btn purple" onclick="window.location.href='mailto:${ContactList[i].email}'">
  <i class="fa-solid fa-envelope"></i>
</button>

    </div> 
    <div class="d-flex gap-2"> 
      <button class="action-btn yellow" onclick="toggleFavorite(${i}, this)">
    <i class="fa-solid fa-star"></i>
  </button> 
  <button class="action-btn red" onclick="toggleEmergency(${i}, this)">
    <i class="fa-solid fa-heart-pulse"></i>
  </button>
 <button class="action-btn gray"
  onclick="editContact(${i})"
  data-bs-toggle="modal"
  data-bs-target="#contactModal">
  <i class="fa-solid fa-pen"></i>
</button>
    <button class="action-btn edit gray" onclick="deleteContact(${i})"> <i class="fa-solid fa-trash"></i> </button> 
</div>
 </div>
  </div>


        `;
  }



}

function updateTotalCount() {
  TotalCardInput.innerText = ContactList.length;//بيبن العدد
}

function updateFavoriteCount() {
  let count = 0;

  for (let i = 0; i < ContactList.length; i++) {
    if (ContactList[i].isFavorite) {
      count++;
    }
  }

  FavoriteCountInput.innerText = count;
}

function updateEmergencyCount() {
  let count = 0;

  for (let i = 0; i < ContactList.length; i++) {
    if (ContactList[i].isEmergency) {
      count++;
    }
  }

  EmergencyCountInput.innerText = count;
}

function displayFavorites() {
  // نحتفظ بالـ header ثابت
  let header = `
        <div class="info-header orange d-flex align-items-center p-3  gap-3">
          <div class="icon-box fav rounded-3">
            <i class="fa-solid fa-star text-white"></i>
          </div>
          <div>
            <h6 class="fw-bold mb-0">Favorites</h6>
            <small class="text-muted">Quick access</small>
          </div>
        </div>
    `;

  let body = "";

  let hasFavorites = false;

  for (let i = 0; i < ContactList.length; i++) {
    if (ContactList[i].isFavorite) {
      hasFavorites = true;
      body += `
                <div class="contacts-card  favorite d-flex align-items-center border border-1 bg-body rounded-4 p-2 mb-2 justify-content-between">

                    <!-- left -->
                    <div class=" d-flex align-items-center gap-1">
                      <div class="avatar bg-primary text-white rounded-3 d-flex align-items-center justify-content-center"
                           style="width:40px;font-size:16px;height:40px;">
                        ${ContactList[i].name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <strong class="d-block text-black" style=" font-size:0.7rem; font-weight: 400;">
                            ${ContactList[i].name}
                        </strong>
                        <small class="text-muted">${ContactList[i].phone}</small>
                      </div>
                    </div>

                    <button class="btn rounded-3 d-flex align-items-center justify-content-center cal-btn"
                      onclick="window.location.href='tel:${ContactList[i].phone}'">
                      <i class="fa-solid fa-phone "></i>
                    </button>

                </div>
            `;
    }
  }

  if (!hasFavorites) {
    body = `<div class="text-center p-5">No favorites yet</div>`;
  }

  FavoriteBox.innerHTML = header + `<div class="info-body p-3 bg-white">${body}</div>`;
}





function displayEmergency() {
  // Header ثابت
  let header = `
        <div class="info-header red d-flex align-items-center p-3 gap-3">
          <div class="icon-box emg rounded-3">
            <i class="fa-solid fa-heart-pulse text-white"></i>
          </div>
          <div>
            <h6 class="fw-bold mb-0">Emergency</h6>
            <small class="text-muted">Urgent contacts</small>
          </div>
        </div>
    `;

  let body = "";
  let hasEmergency = false;

  for (let i = 0; i < ContactList.length; i++) {
    if (ContactList[i].isEmergency) {
      hasEmergency = true;
      body += `
                <div class="contacts-card emergency d-flex align-items-center border border-1 bg-body rounded-4 p-2 mb-2 justify-content-between">

                    <!-- left -->
                    <div class="d-flex align-items-center gap-1">
                      <div class="avatar bg-primary text-white rounded-3 d-flex align-items-center justify-content-center"
                           style="width:40px;font-size:16px;height:40px;">
                        ${ContactList[i].name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <strong class="d-block text-black" style=" font-size:0.7rem; font-weight: 400;">
                            ${ContactList[i].name}
                        </strong>
                        <small class="text-muted">${ContactList[i].phone}</small>
                      </div>
                    </div>

                    <button class="btn rounded-3 d-flex align-items-center justify-content-center call-btn"
                      onclick="window.location.href='tel:${ContactList[i].phone}'">
                      <i class="fa-solid fa-phone "></i>
                    </button>

                </div>
            `;
    }
  }

  if (!hasEmergency) {
    body = `<div class="text-center p-5">No emergency contacts</div>`;
  }

  EmergencyBox.innerHTML = header + `<div class="info-body p-3 bg-white">${body}</div>`;
}


// function deleteContact(index) {
//     ContactList.splice(index, 1); //ب remove يعني الكونتنت من ال array 

//        console.log("Deleted contact at index:", index);
//     console.log("Updated ContactList:", ContactList);

//     saveToLocalStorage();//بيعيد تخزينها

//     displayContact(); // Refresh the displayed contact data
// }


function ClearContact() {
  nameInput.value = null;
  phoneInput.value = null;
  emailInput.value = null;
  addressInput.value = null;
  favoriteCheck.checked = false;
  emergencyCheck.checked = false;

  resetValidation();
}


function searchContact() {
  let term = searchInput.value.toLowerCase(); // ناخد قيمة البحث ونحولها لصغير
  let cartona = ""; // هيحتوي على الكاردز المتطابقة

  for (let i = 0; i < ContactList.length; i++) {
    if (
      ContactList[i].name.toLowerCase().includes(term) || // الاسم
      ContactList[i].phone.includes(term)                 // الرقم
    ) {
      cartona += `
       <div class="contact-card p-4 rounded-4 mb-4">
        <!-- Top section -->
<div class="d-flex gap-3">

  <!-- LEFT COLUMN -->
  <div class="d-flex flex-column gap-3">

    <!-- avatar + name + phone  -->
    <div class="d-flex align-items-start gap-2">

      <div class="avatar-big text-white d-flex align-items-center justify-content-center">
        ${ContactList[i].name.charAt(0).toUpperCase()}

         ${ContactList[i].isFavorite ? `
    <span class="fav-badge border border-3 border-white">
      <i class="fa-solid fa-star text-white"></i>
    </span>` : ""}

    <!-- ايقونة الطوارئ -->
    ${ContactList[i].isEmergency ? `
    <span class="emergency-badge border border-3 border-white">
      <i class="fa-solid fa-heart-pulse text-white"></i>
    </span>` : ""}
      </div>

      <div>
        <h5 class="name mb-1">${ContactList[i].name}</h5>

        <div class="d-flex align-items-center gap-2">
          <span class="icon-box blue">
            <i class="fa-solid fa-phone"></i>
          </span>
          <span class ="phone">${ContactList[i].phone}</span>
        </div>
      </div>

    </div>

    <!-- Email -->
      ${ContactList[i].email ? `
            <div class="d-flex align-items-center gap-2">
              <span class="icon-box purple">
                <i class="fa-solid fa-envelope"></i>
              </span>
              <span>${ContactList[i].email}</span>
            </div>` : ""}

    <!-- Location -->
    ${ContactList[i].address ? `
            <div class="d-flex align-items-center gap-2">
              <span class="icon-box green">
                <i class="fa-solid fa-location-dot"></i>
              </span>
              <span>${ContactList[i].address}</span>
            </div>` : ""}

    <!-- Tags -->
 <div class="d-flex gap-2">
 ${ContactList[i].group && ContactList[i].group !== "Select a group" ? `<span class="tag ${ContactList[i].group.toLowerCase()}">${ContactList[i].group}</span>` : ""}

  ${ContactList[i].isEmergency ? `<span class="tag emergency"><i class="fa-solid fa-heart-pulse me-2"></i>Emergency</span>` : ""}
</div>



  </div>
</div>
<!-- Bottom actions --> 
<div class="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
 <div class="d-flex gap-2">
  <button class="action-btn green" onclick="window.location.href='tel:${ContactList[i].phone}'">

  <i class="fa-solid fa-phone"></i>
</button> 
 <button class="action-btn purple" onclick="window.location.href='mailto:${ContactList[i].email}'">
  <i class="fa-solid fa-envelope"></i>
</button>

    </div> 
    <div class="d-flex gap-2"> 
      <button class="action-btn yellow" onclick="toggleFavorite(${i}, this)">
    <i class="fa-solid fa-star"></i>
  </button> 
  <button class="action-btn red" onclick="toggleEmergency(${i}, this)">
    <i class="fa-solid fa-heart-pulse"></i>
  </button>
   <button class="action-btn gray"
  onclick="editContact(${i})"
  data-bs-toggle="modal"
  data-bs-target="#contactModal">
  <i class="fa-solid fa-pen"></i>
</button>
    <button class="action-btn gray" onclick="deleteContact(${i})"> <i class="fa-solid fa-trash"></i> </button> 
</div>
 </div>
  </div>

      `;
    }
  }

  // لو مفيش نتائج
  if (cartona === "") {
    cartona = `
     <div class="w-100 d-flex flex-column justify-content-center align-items-center text-center d-lg-flex flex-lg-column  ">
    <div class="full d-flex justify-content-center align-items-center mb-1 mt-4 py-4">
      <div class="icon-full d-flex justify-content-center align-items-center rounded-4">
        <i class="fa-solid fa-address-book"></i>
      </div>
    </div>

    <h2>No contacts found</h2>
    <p>Click "Add Contact" to get started</p>
  </div>`;
  }

  contactinfoInput.innerHTML = cartona; // عرض النتائج
}



function saveHandler() {

  if (!validateContact()) {
    return;
  }

  if (currentIndex === null) {
    addContact();
  } else {
    UpdateContact();
  }
}






function editContact(index) {
  currentIndex = index;

  nameInput.value = ContactList[index].name;
  phoneInput.value = ContactList[index].phone;
  emailInput.value = ContactList[index].email;
  addressInput.value = ContactList[index].address;
  favoriteCheck.checked = ContactList[index].isFavorite;
  emergencyCheck.checked = ContactList[index].isEmergency;
  document.getElementById("groupSelect").value = ContactList[index].group;

  document.querySelector(".modal-title").innerText = "Edit Contact";

    resetValidation(); 
}



function UpdateContact() {

  let contact = {
    name: nameInput.value.trim(),
    phone: phoneInput.value.trim(),
    email: emailInput.value.trim(),
    address: addressInput.value.trim(),
    isFavorite: favoriteCheck.checked,
    isEmergency: emergencyCheck.checked,
    group: document.getElementById("groupSelect").value
  };

  ContactList.splice(currentIndex, 1, contact);
  saveToLocalStorage();

  displayContact();
  displayFavorites();
  displayEmergency();
  updateTotalCount();
  updateFavoriteCount();
  updateEmergencyCount()
  ClearContact();
  currentIndex = null;

  Swal.fire({
    icon: 'success',
    title: 'Updated!',
    text: 'Contact updated successfully',
    confirmButtonColor: '#3085d6'
  }).then(() => {
    document.querySelector(".modal-title").innerText = "Add New Contact";

    // قفل المودال
    let modal = bootstrap.Modal.getInstance(
      document.getElementById("contactModal")
    );
    modal.hide();
  });
}



displayFavorites();
displayEmergency();




//دا تبع المكتبه swal 

function deleteContact(index) {
  Swal.fire({
    title: 'Are you sure?',
    text: "You won't be able to revert this!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, delete it!'
  }).then((result) => {
    if (result.isConfirmed) {
      ContactList.splice(index, 1);
      saveToLocalStorage();
      displayContact();
      displayFavorites();
      displayEmergency();
      updateTotalCount();
      updateFavoriteCount();
      updateEmergencyCount()
      
      Swal.fire(
        'Deleted!',
        'Your contact has been deleted.',
        'success'
      )
    }
  });
}



/*
 بص هنا انا هحط اكواد الشريط اللي تحت في الافاتار لما بضغط علي الfav , emergency 
 
بيظهرو فوق في الافاتار او يتشالو
*/

function toggleFavorite(index, btn) {
  // قلب قيمة isFavorite
  ContactList[index].isFavorite = !ContactList[index].isFavorite;

  // حفظ البيانات
  saveToLocalStorage();

  // تحديث العرض
  displayContact();
  displayFavorites();
  updateFavoriteCount();

}

function toggleEmergency(index, btn) {

  ContactList[index].isEmergency = !ContactList[index].isEmergency;


  saveToLocalStorage();

  displayContact();
  displayEmergency();
  updateEmergencyCount()
}





function validateContact() {

  let isValid = true;

  // Reset
  nameError.classList.add("d-none");
  phoneError.classList.add("d-none");
  emailError.classList.add("d-none");

  nameInput.classList.remove("is-invalid");
  phoneInput.classList.remove("is-invalid");
  emailInput.classList.remove("is-invalid");

  // NAME
  if (!nameRegex.test(nameInput.value.trim())) {
    nameError.innerText = "Name must be at least 3 letters";
    nameError.classList.remove("d-none");
    nameInput.classList.add("is-invalid");
    isValid = false;
  }

  // PHONE
  if (!phoneRegex.test(phoneInput.value.trim())) {
    phoneError.innerText = "Enter a valid Egyptian phone number";
    phoneError.classList.remove("d-none");
    phoneInput.classList.add("is-invalid");
    isValid = false;
  }

  // EMAIL (اختياري)
  if (
    emailInput.value.trim() !== "" &&
    !emailRegex.test(emailInput.value.trim())
  ) {
    emailError.innerText = "Invalid email format";
    emailError.classList.remove("d-none");
    emailInput.classList.add("is-invalid");
    isValid = false;
  }

  return isValid;
}


function resetValidation() {
  nameError.classList.add("d-none");
  phoneError.classList.add("d-none");
  emailError.classList.add("d-none");

  nameInput.classList.remove("is-invalid");
  phoneInput.classList.remove("is-invalid");
  emailInput.classList.remove("is-invalid");

  nameTouched = false;
  phoneTouched = false;
  emailTouched = false;
}


function validateNameLive() {
  if (!nameTouched) return;

  if (!nameRegex.test(nameInput.value.trim())) {
    nameError.innerText = "Name must be at least 3 letters";
    nameError.classList.remove("d-none");
    nameInput.classList.add("is-invalid");
  } else {
    nameError.classList.add("d-none");
    nameInput.classList.remove("is-invalid");
  }
}

function validatePhoneLive() {
  if (!phoneTouched) return;

  if (!phoneRegex.test(phoneInput.value.trim())) {
    phoneError.innerText = "Enter a valid Egyptian phone number";
    phoneError.classList.remove("d-none");
    phoneInput.classList.add("is-invalid");
  } else {
    phoneError.classList.add("d-none");
    phoneInput.classList.remove("is-invalid");
  }
}

function validateEmailLive() {
  if (!emailTouched) return;

  if (
    emailInput.value.trim() !== "" &&
    !emailRegex.test(emailInput.value.trim())
  ) {
    emailError.innerText = "Invalid email format";
    emailError.classList.remove("d-none");
    emailInput.classList.add("is-invalid");
  } else {
    emailError.classList.add("d-none");
    emailInput.classList.remove("is-invalid");
  }
}


nameInput.addEventListener("input", function () {
  nameTouched = true;
  validateNameLive();
});

phoneInput.addEventListener("input", function () {
  phoneTouched = true;
  validatePhoneLive();
});

emailInput.addEventListener("input", function () {
  emailTouched = true;
  validateEmailLive();
});
