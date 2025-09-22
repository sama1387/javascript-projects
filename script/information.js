function loaduser() {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "https://api.github.com/users", true);
    xhr.onload = function () {
        if (xhr.status == 200) {
            var users = JSON.parse(this.responseText);
        }
        for (var i in users) {
            var li = document.createElement('li');
            li.className = "li-info";
            var img = document.createElement('img');
            img.className = "img-info";
            img.setAttribute("src", users[i].avatar_url);
            li.append(img);
            var h3 = document.createElement('h3');
            var a = document.createElement('a');
            a.innerText = users[i].login;
            h3.append(a);
            img.after(h3);
            document.querySelector(".information").append(li);
        }
    }

    xhr.send();
}

loaduser();