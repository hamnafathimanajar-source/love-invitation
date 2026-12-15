
function sendReply() {

    let reply = document.getElementById("reply").value;

    if (reply.trim() === "") {
        document.getElementById("message").innerHTML =
            "Please write something first! ❤️";
        return;
    }

    fetch("/reply", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            reply: reply
        })

    })

    .then(response => response.json())

    .then(data => {

        document.getElementById("message").innerHTML =
            data.message;

        document.getElementById("reply").value = "";

    })

    .catch(error => {
        document.getElementById("message").innerHTML =
            "Something went wrong!";
        console.log(error);
    });

}
