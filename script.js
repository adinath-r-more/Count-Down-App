const endDate = "30 January 2026 04:25 PM"

document.getElementById("end-date").innerText = endDate;
const inputs = document.querySelectorAll("input");


function clock(){
    const end = new Date(endDate);
    const now = new Date();
    const diff = (end - now) /1000;

    if (diff < 0) return;

    // CONVERT INTO DAYS
    inputs[0].value = Math.floor(diff / 3600 / 24);
    // CONVERT INTO HOURS
    inputs[1].value = Math.floor(diff / 3600) % 24;
    // CONVERT INTO MINUTES
    inputs[2].value = Math.floor(diff / 60 ) % 60;
    // CONVERT INTO SECONDS
    inputs[3].value = Math.floor(diff ) % 60;

}

clock();

setInterval(
    () =>{
        clock()
    },
    1000
)