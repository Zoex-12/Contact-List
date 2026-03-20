const apiEnd = "https://randomuser.me/api/1.4/?results=5";

let userData = [];

// Slide to go to next page

const appPage = document.getElementById("appPage");

const HomePage = document.getElementById("homePage");
const slider = document.getElementById("mySlide");

slider.addEventListener("input", (e) => {
  const label = document.getElementById("label");
  const { value } = e.target;

  if (value > 70) {
    label.textContent = "";
    displayAppScreen();
  } else {
    label.textContent = "Slide To unlock";
  }
});

const displayAppScreen = () => {
  HomePage.remove();

  appPage.style.display = "block";
};

const fetchUsers = async (url) => {
  // fetch(url)
  //   .then((response) => {
  //     return response.json();
  //   })
  //   .then((data) => {
  //     console.log(data);
  //   })
  //   .catch((error) => {
  //     console.log(error);
  //   });

  const response = await fetch(url);
  const data = await response.json();
  userData = data.results;

  document.querySelector(".showSpinner").style.display = "none";

  displayUser(userData);

  // Fetching the users
  // Promise method
  // fetch(url)
  //   .then((response) => {
  //     console.log(response);
  //     return response.json();
  //   })
  //   .then((data) => {
  //     console.log(data);
  //   })
  //   .catch((error) => {
  //     console.log(error);
  //   });

  // async/await

  // const response = await fetch(url, {
  //   method: "GET",
  //   headers: {
  //     "x-api-key": apiKey,
  //     "Content-Type": "application/json",
  //   },
  // });
  // const data = await response.json();
  // console.log(data);
};

fetchUsers(apiEnd);

const displayUser = (userList) => {
  let str = "";
  console.log(userList);
  document.getElementById("list").style.display = "block";

  userList.forEach((item, i) => {
    str += `
                  <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button
                      class="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapse${i}"
                      aria-expanded="false"
                      aria-controls="flush-collapse${i}"
                    >
                      <div
                        class="wrap-head d-flex align-items-center w-100"
                        style="gap: 1rem"
                      >
                        <img src="${item.picture.thumbnail}"
                          class="profile"
                          style="
                            width: 50px;
                            height: 50px;
                            
                            border-radius: 50%;
                          "
                        ></img>
                        <div class="overView-Detail">
                          <div class="name">
                            <span class="fw-bold">${item.name.title}.</span> <span class="fw-bold"> ${item.name.first + item.name.last} </span>
                          </div>
                          <div class="location">
                            <span>${item.location.street.name}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </h2>
                  <div
                    id="flush-collapse${i}"
                    class="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      <div
                        class="ifo-wrapper d-flex justify-content-center flex-column align-items-center gap-3"
                      >
                        <img src="${item.picture.medium}"
                          class="main-profile"
                          style="
                            width: 100px;
                            height: 100px;
                           
                            border-radius: 50%;
                          "
                        ></img>

                        <div class="info-content">
                          <div class="fw-bolder">
                            <i
                              class="bi bi-person-circle"
                              style="margin-right: 10px"
                            ></i>
                           <span class="fw-bold"> ${item.name.title}</span> <span class="fw-bold">${item.name.first + item.name.last}</span>
                          </div>
                          <div class="">
                            <a href="tel:9840186423"
                              ><i
                                class="bi bi-telephone"
                                style="margin-right: 10px"
                              ></i
                              >${item.phone}</a
                            >
                          </div>
                          <div class="">
                            <a href="mailto:sfds@gmail.com">
                              <i
                                class="bi bi-envelope"
                                style="margin-right: 10px"
                              ></i
                              >${item.email}</a
                            >
                          </div>
                          <div class="">
                            <a
                              href="https://www.google.com/maps/place/Kapurdhara"
                              target="_blank"
                              ><i
                                class="bi bi-globe"
                                style="margin-right: 10px"
                              ></i>
                             ${item.location.city}</a
                            >
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>`;
  });

  const ListElm = document.getElementById("userAccordian");
  ListElm.innerHTML = str;
};

const search = () => {
  document.getElementById("Search").addEventListener("keyup", (e) => {
    const { value } = e.target;
    const filteredUsers = userData.filter((item) => {
      if (item.name.first.includes(value) || item.name.last.includes(value)) {
        return item;
      }
    });
    if (filteredUsers.length === 0) {
      document.getElementById("userCount").innerText = `${0} contacts`;
    }

    let str = "";

    filteredUsers.forEach((item, i) => {
      document.getElementById("userCount").innerText =
        `${filteredUsers.length} contacts`;
      str += `
                  <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button
                      class="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapse${i}"
                      aria-expanded="false"
                      aria-controls="flush-collapse${i}"
                    >
                      <div
                        class="wrap-head d-flex align-items-center w-100"
                        style="gap: 1rem"
                      >
                        <img src="${item.picture.thumbnail}"
                          class="profile"
                          style="
                            width: 50px;
                            height: 50px;
                            
                            border-radius: 50%;
                          "
                        ></img>
                        <div class="overView-Detail">
                          <div class="name">
                            <span class="fw-bold">${item.name.title}.</span> <span class="fw-bold"> ${item.name.first + item.name.last} </span>
                          </div>
                          <div class="location">
                            <span>${item.location.street.name}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </h2>
                  <div
                    id="flush-collapse${i}"
                    class="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      <div
                        class="ifo-wrapper d-flex justify-content-center flex-column align-items-center gap-3"
                      >
                        <img src="${item.picture.medium}"
                          class="main-profile"
                          style="
                            width: 100px;
                            height: 100px;
                           
                            border-radius: 50%;
                          "
                        ></img>

                        <div class="info-content">
                          <div class="fw-bolder">
                            <i
                              class="bi bi-person-circle"
                              style="margin-right: 10px"
                            ></i>
                           <span class="fw-bold"> ${item.name.title}</span> <span class="fw-bold">${item.name.first + item.name.last}</span>
                          </div>
                          <div class="">
                            <a href="tel:9840186423"
                              ><i
                                class="bi bi-telephone"
                                style="margin-right: 10px"
                              ></i
                              >${item.phone}</a
                            >
                          </div>
                          <div class="">
                            <a href="mailto:sfds@gmail.com">
                              <i
                                class="bi bi-envelope"
                                style="margin-right: 10px"
                              ></i
                              >${item.email}</a
                            >
                          </div>
                          <div class="">
                            <a
                              href="https://www.google.com/maps/place/Kapurdhara"
                              target="_blank"
                              ><i
                                class="bi bi-globe"
                                style="margin-right: 10px"
                              ></i>
                             ${item.location.city}</a
                            >
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>`;
    });
    const ListElm = document.getElementById("userAccordian");
    ListElm.innerHTML = str;
  });
};
search();

// Qick note on Promise :-
//                          A promise is an Object that manages Asynchronous operations. Wrap a promsie object around {asynchronous code}. "I promsie to retuen a value"

//  Pending --> Resolved or Rejected

// Syntax :- const promise1 = new Promise ((resolve, rejected)=>{ asynchronous code})

// const walkDog = () => {
//   const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("You walk the dog");
//     }, 2000);
//   });

//   return promise;
// };

// const cleanKitchen = () => {
//   const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Clean the Kitchen");
//     }, 2500);
//   });

//   return promise;
// };

// const takeTrashOut = () => {
//   const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Take the trash out");
//     }, 1500);
//   });
//   return promise;
// };

// walkDog()
//   .then((value) => {
//     console.log(value);
//     return cleanKitchen();
//   })
//   .then((value) => {
//     console.log(value);
//     return takeTrashOut();
//   })
//   .then((value) => {
//     console.log(value);
//   });
