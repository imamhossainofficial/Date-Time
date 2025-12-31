const dayEl = document.getElementById("day");
      const dateEl = document.getElementById("date");
      const timeEl = document.getElementById("time");

      function updateDateTime() {
        const d = new Date();

        dayEl.innerHTML = d.toLocaleDateString("en-US", {
          weekday: "long",
        });

        dateEl.innerHTML = d.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        });

        timeEl.innerHTML = d.toLocaleTimeString();
      }

      updateDateTime();
      setInterval(updateDateTime, 1000);