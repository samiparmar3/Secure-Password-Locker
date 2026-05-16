const passwordInput = document.querySelector("#passwordInput");
const saveBtn = document.querySelector("#saveBtn");
const showBtn = document.querySelector("#showBtn");
const updateBtn = document.querySelector("#updateBtn");

const message = document.querySelector("#message");

function createLocker() {

    let password = "";

    function savePassword() {

        if(passwordInput.value === ""){
            message.textContent = "Please Enter Password";

            return;
        }

        password = passwordInput.value;

        message.textContent = "Password Saved Successfully";

        passwordInput.value = "";
    }

    function showPassword() {

        if(password === ""){
            message.textContent = "No Password Saved";
            return;
        }

        message.textContent = `Saved Password : ${password}`;
    }

    function updatePassword() {

        if(passwordInput.value === ""){
            message.textContent = "Enter New Password";
            return;
        }

        password = passwordInput.value;

        message.textContent = "Password Updated Successfully";

        passwordInput.value = "";
    }

    return {
        savePassword,
        showPassword,
        updatePassword
    };
}

const locker = createLocker();

saveBtn.addEventListener("click", locker.savePassword);

showBtn.addEventListener("click", locker.showPassword);

updateBtn.addEventListener("click", locker.updatePassword);