async function loadStatus() {
    const response = await fetch('https://api.tfl.gov.uk/Line/Mode/tube/Status', {
        cache: 'no-store'
    });
    const lines = await response.json();


    const output = document.getElementById("lines"); 
    const template = document.getElementById("line-template");

    output.innerHTML = "";

    const lineColors = {
        "bakerloo": "#b26300",
       "central": "#dc241f",
        "circle": "#ffd329",
        "district": "#007d32",
        "hammersmith-city": "#f4a9be",
        "jubilee": "#a1a5a7",
        "metropolitan": "#9b0058",
        "northern": "#b4da55",
        "piccadilly": "#0025a8",
        "victoria": "#0098d4",
        "waterloo-city": "#95cadd" 
    };

    let latestFrom = null;

    lines.forEach(line => {
        const status = line.lineStatuses[0];
        const copy = template.content.cloneNode(true);
        // const color = lineColors[line.id] ?? "#000";

        const nameEl = copy.querySelector(".name");
        nameEl.textContent = line.name;
        nameEl.classList.add(line.id);
        // nameEl.style.color = color;

        const statusEl = copy.querySelector(".statusSeverityDescription");
        statusEl.textContent = status.statusSeverityDescription;
        statusEl.classList.add(line.id);
        // statusEl.style.color = color;

        const reasonEl = copy.querySelector(".reason");
        reasonEl.textContent = status.reason ?? "";
        reasonEl.classList.add(line.id);
        // reasonEl.style.color = color;

        const createdEl = copy.querySelector(".created");
        const from = status.validityPeriods[0]?.fromDate;
        createdEl.textContent = from ? new Date(from).toLocaleString('en-GB', {timeZone: 'Europe/London'}) : "";
        // createdEl.style.color = color;

        output.appendChild(copy);
    });

 
};

function showTime() {

    const today = new Date();
    let h = today.getHours();
    let m = today.getMinutes();
    let s = today.getSeconds();
    m = checkTime(m);
    s = checkTime(s);

    document.getElementById('time').innerHTML = h + ":" + m + ":" + s;
    setTimeout(showTime, 1000);

}

function checkTime(i) {
    if (i < 10) {i = "0" + i};
    return i;
}

showTime();
loadStatus();
setInterval(loadStatus, 6000);





























