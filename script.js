```javascript
// SAVE AND LOAD DATA
let tasks = JSON.parse(localStorage.getItem("lifecraftTasks")) || [];

let studySessions =
    JSON.parse(localStorage.getItem("lifecraftStudy")) || [];

function saveTasks() {
    localStorage.setItem("lifecraftTasks", JSON.stringify(tasks));
}

function saveStudy() {
    localStorage.setItem("lifecraftStudy", JSON.stringify(studySessions));
}

// TASK MANAGER
function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (!task) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now() + Math.random(),
        text: task
    });

    saveTasks();
    input.value = "";
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const button = document.createElement("button");

        span.textContent = "🌟 " + task.text;
        button.textContent = "Done ✓";

        button.onclick = function() {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        };

        li.append(span, button);
        list.appendChild(li);
    });
}

// STUDY PLANNER
function addStudySession() {
    const subject = document.getElementById("subject").value;
    const topic = document.getElementById("topic").value.trim();
    const date = document.getElementById("studyDate").value;
    const time = document.getElementById("studyTime").value;

    if (!subject || !topic || !date || !time) {
        alert("Please fill in all study session details!");
        return;
    }

    studySessions.push({
        id: Date.now() + Math.random(),
        subject: subject,
        topic: topic,
        date: date,
        time: time,
        completed: false
    });

    saveStudy();

    document.getElementById("subject").value = "";
    document.getElementById("topic").value = "";
    document.getElementById("studyDate").value = "";
    document.getElementById("studyTime").value = "";

    renderStudySessions();
}

function renderStudySessions() {
    const list = document.getElementById("studyList");
    list.innerHTML = "";

    if (studySessions.length === 0) {
        list.innerHTML =
            '<p class="empty">No study sessions yet. Add one above!</p>';
    }

    studySessions.sort((a, b) => {
        return (a.date + a.time).localeCompare(b.date + b.time);
    });

    studySessions.forEach(session => {
        const item = document.createElement("div");

        item.className = "study-item";

        if (session.completed) {
            item.classList.add("completed");
        }

        const title = document.createElement("h4");
        title.textContent = "📚 " + session.subject;

        const topic = document.createElement("p");
        topic.textContent = "📝 Topic: " + session.topic;

        const date = document.createElement("p");
        date.textContent = "📅 Date: " + session.date;

        const time = document.createElement("p");
        time.textContent = "⏰ Time: " + session.time;

        const status = document.createElement("p");
        status.textContent = session.completed
            ? "✅ Completed"
            : "⏳ Not completed";

        const doneButton = document.createElement("button");
        doneButton.className = "done-btn";
        doneButton.textContent = session.completed
            ? "Undo"
            : "Mark Complete";

        doneButton.onclick = function() {
            session.completed = !session.completed;
            saveStudy();
            renderStudySessions();
        };

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            if (confirm("Delete this study session?")) {
                studySessions = studySessions.filter(
                    s => s.id !== session.id
                );

                saveStudy();
                renderStudySessions();
            }
        };

        item.append(
            title,
            topic,
            date,
            time,
            status,
            doneButton,
            deleteButton
        );

        list.appendChild(item);
    });

    updateStats();
}

// PROGRESS DASHBOARD
function updateStats() {
    const total = studySessions.length;

    const completed = studySessions.filter(
        session => session.completed
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalSessions").textContent = total;

    document.getElementById("completedSessions").textContent =
        completed;

    document.getElementById("progress").textContent =
        percentage + "%";
}

// LOAD SAVED DATA WHEN WEBSITE OPENS
renderTasks();
renderStudySessions();
```
