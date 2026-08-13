let addIncomeButton = document.querySelector("#add-income-button")

let addIncomeDialog = document.querySelector("#add-income-dialog")
let addIncomeForm = document.querySelector("#add-income-form")

addIncomeButton.addEventListener("click", function(e) {
    e.preventDefault
    addIncomeDialog.showModal()
})
