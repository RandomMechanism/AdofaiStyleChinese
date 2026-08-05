let names = {};

(async function loadNames() {
    try {
        const res = await fetch("names.json");
        if (!res.ok) throw new Error(`Failed to fetch names.json: ${res.status} ${res.statusText}`);
        names = await res.json();
    } catch (err) {
        console.error("Error loading names.json:", err);
        names = {};
    }
})();

function escapeRegExp(string) {
    return String(string).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function convert(input = "") {
    let output = input;
    for (let i = 0; i < 2; i++) {
        for (const key of Object.keys(names)) {
            const name = names[key];
            const pattern = `(${escapeRegExp(key)})? ?${escapeRegExp(name)} ?`;
            const filter = new RegExp(pattern, "gi");
            output = output.replace(filter, `${key} ${name} `);
        }
    }
    return output;
}
function convertEvent() {
    let str = document.getElementById("converter_input").value;
    document.getElementById("converter_output").value = convert(str);
}
function clearInputEvent() {
    document.getElementById("converter_input").value = "";
    document.getElementById("converter_output").value = "";
}
