const STORAGE_KEY = "feedback-form-state";

const form = document.querySelector(".feedback-form");


let formState = {
  email: "",
  message: "",
};


const savedData = localStorage.getItem(STORAGE_KEY);
if (savedData) {
  const parsedData = JSON.parse(savedData);
  formState = { ...formState, ...parsedData };
  

  form.elements.email.value = formState.email || "";
  form.elements.message.value = formState.message || "";
}


form.addEventListener("input", (event) => {
  const { name, value } = event.target;
  

  if (name === "email" || name === "message") {
    formState[name] = value.trim();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
  }
});


form.addEventListener("submit", (event) => {
  event.preventDefault();
  

  if (formState.email === "" || formState.message === "") {
    alert("Fill please all fields");
    return;
  }
  

  console.log(formState);
  
  localStorage.removeItem(STORAGE_KEY);
  form.reset();
  formState = { email: "", message: "" };
});