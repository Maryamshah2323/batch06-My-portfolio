let display = document.getElementById("display");

function press(value) {
    display.value = display.value + value;
}

function calculate() {
    try {
        if (display.value === "") {
            return;
        }

        let result = eval(display.value);

        if (!isFinite(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }

    } catch {
        display.value = "Error";
    }
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}