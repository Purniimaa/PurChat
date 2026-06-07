const connection = new signalR.HubConnectionBuilder()
    .withUrl("/chatHub")
    .build();

connection.on("ReceiveMessage", function (user, message, time) {

    document.getElementById("chatBox").innerHTML += `
        <div class="message">
            <strong>${user}</strong><br/>
            ${message}
            <div style="font-size:11px">
                ${time}
            </div>
        </div>
    `;

    const box = document.getElementById("chatBox");
    box.scrollTop = box.scrollHeight;
});

document.getElementById("send-btn")
    .addEventListener("click", function () {

        let user =
            document.getElementById("username").value;

        let message =
            document.getElementById("message").value;

        connection.invoke(
            "SendMessage",
            user,
            message
        );

        document.getElementById("message").value = "";
    });

connection.start();