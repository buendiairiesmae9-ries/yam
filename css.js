let seconds = 0;
    let minutes = 0;
    let hours = 0;
    let interval = null;

    const timerDisplay = document.getElementById("timer");
    const statusDisplay = document.getElementById("status");

    function updateDisplay() {
        let h = hours.toString().padStart(2, '0');
        let m = minutes.toString().padStart(2, '0');
        let s = seconds.toString().padStart(2, '0');
        timerDisplay.textContent = `${h}:${m}:${s}`;
    }

    function startTimer() {
        if (interval) return; /* prevent multiple intervals */

        statusDisplay.textContent = "Status: Running";

        interval = setInterval(function () {
            seconds++;

            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }

            if (minutes === 60) {
                minutes = 0;
                hours++;
            }

            updateDisplay();
        }, 1000);
    }

    function pauseTimer() {
        if (!interval) return;

        clearInterval(interval);
        interval = null;
        statusDisplay.textContent = "Status: Paused";
    }

    function resetTimer() {
        clearInterval(interval);
        interval = null;

        seconds = 0;
        minutes = 0;
        hours = 0;

        updateDisplay();
        statusDisplay.textContent = "Status: Reset";
    }

    /* Button event listeners */
    document.getElementById("start").addEventListener("click", function () {
        startTimer();
    });

    document.getElementById("pause").addEventListener("click", function () {
        pauseTimer();
    });

    document.getElementById("reset").addEventListener("click", function () {
        resetTimer();
    });

    /*Keyboard shortcuts */
    document.addEventListener("keydown", function (event) {
        if (event.key.toLowerCase() === 's') {
            startTimer();
        } else if (event.key.toLowerCase() === 'p') {
            pauseTimer();
        } else if (event.key.toLowerCase() === 'r') {
            resetTimer();
        }
    });

    // Initialize display
    updateDisplay();
