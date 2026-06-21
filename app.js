const shovmodal = document.querySelector(".show-modal");
const modalEl = document.querySelector(".modal");
modalEl.classList.add("hidden");
function toggleModal() {
  modalEl.classList.toggle("hidden");
  shovmodal.classList.toggle("hidden");
}
