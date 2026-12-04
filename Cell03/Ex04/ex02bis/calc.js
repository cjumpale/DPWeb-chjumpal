$(document).ready(function() {

    $("#calculator").submit(function(event) {

        event.preventDefault();

        const a = Number($("#left").val());
        const b = Number($("#right").val());
        const op = $("#operator").val();

        if (
            $("#left").val() === "" ||
            $("#right").val() === "" ||
            !Number.isInteger(a) ||
            !Number.isInteger(b) ||
            a < 0 || b < 0
        ) {
            alert("Error :(");
            return;
        }

        if ((op === "/" || op === "%") && b === 0) {
            alert("It's over 9000!");
            return;
        }

        let result;

        switch (op) {
            case "+":
                result = a + b;
                break;

            case "-":
                result = a - b;
                break;

            case "*":
                result = a * b;
                break;

            case "/":
                result = a / b;
                break;

            case "%":
                result = a % b;
                break;
        }

        alert(result);
        console.log(result);

    });

    setInterval(function() {
        alert("Please, use me...");
    }, 30000);

});
