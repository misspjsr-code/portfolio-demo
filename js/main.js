
function selectPlan(plan) {
    localStorage.setItem("selectedPlan", plan);
    alert("You selected: " + plan.toUpperCase());
    // later redirect to editor/dashboard
}
