
var lobby_page = `<div class = "content">
<ul class = "room-list">
  <li>
      <a href = "#/chat/1"> <img src = "assets/everyone-icon.png">	&nbsp;	&nbsp;Everyone in CPEN400A</a>
  </li>

  <hr>

  <li>
      <a href = "#/chat/2"><img src = "assets/bibimbap.jpg">	&nbsp;	&nbsp;Foodies only</a>
  </li>

  <hr>

  <li>
      <a href = "#/chat/3"><img src = "assets/minecraft.jpg">	&nbsp;	&nbsp;Gamers unite</a>
  </li>

  <hr>

  <li>
      <a href = "#/chat/4"><img src = "assets/canucks.png">	&nbsp;	&nbsp;Canucks Fans</a>
  </li>

  <hr>

</ul>

<div class = "page-control">
  <form class = "text">
    <input type="text" placeholder = "Room number">
  </form>
  
  <button class = "create" type="button">Create Room</button>

</div>

</div>`

var chat_page = ` <div class = "content">
<h4 class = "room-name"> &nbsp;Everyone in CPEN400A</h4>
<hr>
  <div class = "message-list">

    <div class = "message">
      <span class = "message-user"><b>Alice</b><br></span>
      <span class = "message-text">Hi Guys!<br></span>
    </div>

    <div class = "message my-message">
      <span class = "message-user"><b>Bob</b><br></span>
      <span class = "message-text">How is everyone doing today?<br></span>
    </div>

    <div class = "message">
      <span class = "message-user"><b>Alice</b><br></span>
      <span class = "message-text">I am doing great! I just finished my project.<br></span>
    </div>

    <div class = "message">
      <span class = "message-user"><b>Charlie</b><br></span>
      <span class = "message-text">Ugh... I am still trying to debugmy sorting algorithm...<br></span>
    </div>

    <div class = "message my-message">
      <span class = "message-user"><b>Bob</b><br></span>
      <span class = "message-text">Do you need some help with that Charlie?<br></span>
    </div>

    <div class = "message">
      <span class = "message-user"><b>Alice</b><br></span>
      <span class = "message-text">I can help with that too<br></span>
    </div>


  </div>

  <div class = "page-control">
    
      <textarea type= "text"></textarea>
    
    
    <button type="button" class = "send">Send</button>
  
  </div>
  
</div>`

var profile_page = `<div class = "content">
<div class = "profile-form">
    <div class = "form-field">
        <label>Username</label>
        <form>
            <input type= "text" class = "fill1">
        </form>
    </div>

    <div class = "form-field">
        <label>Password</label>
        <form>
            <input type= "text" class = "fill2">
        </form>
    </div>

    <div class = "form-field">
        <label id = "special">Avater Image</label>
        <img id = "profile" src = "assets/profile-icon.png">
        <button type = "button" >Choose File</button>
        <p> &nbsp;No file chosen</p>
    </div>

    <div class = "form-field">
        <label>About</label>
        <form>
            <input type= "text" class = "fill3">
        </form>
    </div>

</div>

<div class = "page-control">
    <button type="button" class = "save">Save</button>
</div>


</div>`

var profile = {username: "Alice"};

function sanitize(string) {
  const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
  };
  const reg = /[&<>]/ig;
  return string.replace(reg, (match)=>(map[match]));
}

var Service = {
  origin: window.location.origin,
  getAllRooms: function() {
    var xhr = new XMLHttpRequest();
    var response = new Promise(function(resolve, reject) {
      xhr.open("GET", Service.origin + "/chat");

      xhr.onload = function() {
        if (xhr.status == 200) {
          var resp = JSON.parse(xhr.responseText);
          resolve(resp);
        } else {
          reject((new Error(xhr.responseText)));
        }
      };
      xhr.timeout = function() {
        reject((new Error(xhr.status)));
      }
      xhr.onerror = function() {
        reject((new Error(xhr.status)));
      };
      xhr.onabort = function() {
        reject((new Error(xhr.status)));
      };
      xhr.timeout = 500;
      xhr.send();
    })

    return response;
  },
  addRoom: function(data) {
    var xhr = new XMLHttpRequest();
    var response = new Promise(function(resolve, reject) {
      xhr.open("POST", Service.origin + "/chat", true);
      xhr.setRequestHeader('Content-Type', 'application/json');

      xhr.onload = function() {
        if (xhr.status == 200) {
          var resp = JSON.parse(xhr.responseText);
          resolve(resp);
        } else {
          reject((new Error(xhr.responseText)));
        }
      };
      xhr.timeout = function() {
        reject((new Error(xhr.status)));
      }
      xhr.onerror = function() {
        reject((new Error(xhr.status)));
      };
      xhr.onabort = function() {
        reject((new Error(xhr.status)));
      };
      xhr.timeout = 500;
      xhr.send(JSON.stringify(data));
    })

    return response;
  },
  getLastConversation: function(roomId, before) {
    var xhr = new XMLHttpRequest();
    var response = new Promise(function(resolve, reject) {
      xhr.open("GET", Service.origin + "/chat/" + roomId + "/messages?before=" + before.toString());

      xhr.onload = function() {
        if (xhr.status == 200) {
          var resp = JSON.parse(xhr.responseText);
          resolve(resp);
        } else {
          reject((new Error(xhr.responseText)));
        }
      };
      xhr.timeout = function() {
        reject((new Error(xhr.status)));
      }
      xhr.onerror = function() {
        reject((new Error(xhr.status)));
      };
      xhr.onabort = function() {
        reject((new Error(xhr.status)));
      };
      xhr.timeout = 1000;
      xhr.send();
    })
    return response;
  },
  getProfile: function() {
    var xhr = new XMLHttpRequest();
    var response = new Promise(function(resolve, reject) {
      xhr.open("GET", Service.origin + "/profile");

      xhr.onload = function() {
        if (xhr.status == 200) {
          var resp = JSON.parse(xhr.responseText);
          resolve(resp);
        } else {
          reject((new Error(xhr.responseText)));
        }
      };
      xhr.timeout = function() {
        reject((new Error(xhr.status)));
      }
      xhr.onerror = function() {
        reject((new Error(xhr.status)));
      };
      xhr.onabort = function() {
        reject((new Error(xhr.status)));
      };
      xhr.timeout = 500;
      xhr.send();
    })
    return response;
  }
};

function* makeConversationLoader(room) {
  var last_timeStamp = room.timestamp;
  var lastConv = undefined;
  var loading = true;

  while(loading) {
        room.canLoadConversation = false;
        Service.getLastConversation(room.id, last_timeStamp).then(
          (result) => {
            if (result == null) {
              loading = false;
            }
            else {
              lastConv = result;
              last_timeStamp = result.timestamp;
              room.canLoadConversation = true;
              room.addConversation(result);
            }
          
          
        
      })
      yield lastConv;
  }
}

function emptyDOM (elem){
  while (elem.firstChild) elem.removeChild(elem.firstChild);
}

function createDOM (htmlString){
  let template = document.createElement('template');
  template.innerHTML = htmlString.trim();
  return template.content.firstChild;
}

window.addEventListener("load", main);

function main() {
  var socket = new WebSocket("ws://localhost:8000");
  var lobby = new Lobby();
  var lobbyView = new LobbyView(lobby);
  var chatView = new ChatView(socket);
  var profileView = new ProfileView();

  Service.getProfile().then(
    (result)=>{
        profile.username = result.username;
       
    },
    (error)=>{
        console.log(error);
    }
)

  socket.addEventListener("open", function(event) {
    console.log("Connected to server");
  });
  
  socket.addEventListener("message", function(event) {
    var data = JSON.parse(event.data);
    var room = lobby.getRoom(data.roomId);
    room.addMessage(data.username, data.text);
  });
  
  function renderRoute() {
    if(window.location.hash == "#/" || window.location.hash == "") {
        var element = document.getElementById("page-view");
        emptyDOM(element);
        element.appendChild(lobbyView.elem);
    }
    else if (window.location.hash.startsWith("#/chat")) {
      
      var url_string = window.location.hash.split("/");
      var room_id  = url_string[url_string.length-1];
      var room = lobby.getRoom(room_id);
      if(room != null) {
        chatView.setRoom(room);
      }
      var element = document.getElementById("page-view");
      emptyDOM(element);
      element.appendChild(chatView.elem);
    }
    else if (window.location.hash == "#/profile") {
      console.log("profile");
        var element = document.getElementById("page-view");
        emptyDOM(element);
        element.appendChild(profileView.elem);
    }
  }

  function refreshLobby() {
    Service.getAllRooms().then(
      (result) => {
  
        for(var i = 0; i < result.length; i++) {
          if(!(result[i]._id in lobby.rooms)) {
            console.log("adding room");
            lobby.addRoom(result[i]._id, result[i].name, result[i].image, result[i].messages);
            
          } else {
            lobby.rooms[result[i]._id].name = result[i].name;
            lobby.rooms[result[i]._id].image = result[i].image;
          }
        }
        console.log(result);
        
      }, (err) => {
        console.log(err);
      }
    )
  }

  refreshLobby();
  renderRoute();

  setInterval(refreshLobby, 5000);
  
  console.log("main");
  window.addEventListener("popstate", renderRoute);

  cpen322.export(arguments.callee, {refreshLobby, renderRoute, lobbyView, chatView, profileView, lobby, socket});
}



class LobbyView {
  constructor(lobby) {
    this.lobby = lobby;
    this.elem = createDOM(lobby_page);
    this.listElem = this.elem.querySelector("ul.room-list");
    this.inputElem = this.elem.querySelector("input");
    this.buttonElem = this.elem.querySelector("button");
    this.redrawList();
    var self = this;
    this.buttonElem.addEventListener("click", function () {
      var room = {name: self.inputElem.value, image:"assets/everyone-icon.png"};
      if(self.inputElem.value != "") {
      //   self.lobby.addRoom(self.listElem.length+1,self.inputElem.value);
      // }
      // self.inputElem.value = "";
        Service.addRoom(room).then(
          (result) => {
            self.lobby.addRoom(result._id, result.name, result.image, []);
          }, (err) => {
            console.log(err);
          }
        )
      }
      self.inputElem.value = "";
    });
    this.lobby.onNewRoom = function (room) {
      var room_elem = createDOM(
        `<li>
          <a href = "#/chat/${room.id}"> <img src = "${room.image}">	&nbsp;	&nbsp;${room.name}</a>
        </li>
        `)
      self.listElem.appendChild(room_elem);
      self.listElem.appendChild(createDOM(`<hr>`));
    };
    
  }

  redrawList () {
    emptyDOM(this.listElem);
    for (var id in this.lobby.rooms) {
      var room_elem = createDOM(
      `<li>
        <a href = "#/chat/${this.lobby.rooms[id].id}"> <img src = "${this.lobby.rooms[id].image}">	&nbsp;	&nbsp;${this.lobby.rooms[id].name}</a>
      </li>
      `)
      this.listElem.appendChild(room_elem);
      this.listElem.appendChild(createDOM(`<hr>`));
    }
    
  };

}

class ChatView {
  constructor(socket) {
    var self = this;
    this.elem = createDOM(chat_page);
    this.titleElem = this.elem.querySelector("h4");

    this.chatElem = this.elem.querySelector("div.message-list");
    this.chatElem.addEventListener("wheel", function(event) {
      if ((self.chatElem.scrollTop <= 0) && ((event.deltaY >= 0) == false) && (self.room.canLoadConversation == true)) {
        self.room.getLastConversation.next();
      }
    })
    this.inputElem = this.elem.querySelector("textarea");
    this.inputElem.addEventListener("keyup", function (event) {
      if ((event.keyCode === 13) && (!event.shiftKey)) {
        self.sendMessage();
      }
    });
    this.buttonElem = this.elem.querySelector("button");
    
    this.buttonElem.addEventListener("click", function (){
      self.sendMessage();
    });
    this.room = null;
    this.socket = socket;
  }

  sendMessage() {

    if(this.room != null) {
      this.room.addMessage(profile.username, this.inputElem.value);
      
      console.log(this.inputElem.value);
      this.socket.send(JSON.stringify({
        roomId: this.room.id,
        username: profile.username,
        text: this.inputElem.value
      }));

      this.inputElem.value = "";
    }
  }

  setRoom (room) {
    this.room = room;
    this.titleElem.innerText = room.name;
    emptyDOM(this.chatElem);
    var self = this;
    this.room.onFetchConversation = function (conversation) {
      console.log(conversation);
      var hb = self.chatElem.scrollHeight;
      console.log(hb);
      for(var i = conversation.messages.length-1; i >= 0; i--) {
        console.log(conversation.messages[i]);
        if (conversation.messages[i].username == profile.username) {
            var message_elem = createDOM(
              `<div class = "message my-message">
                <span class = "message-user"><b>${conversation.messages[i].username}</b><br></span>
                <span class = "message-text">${sanitize(conversation.messages[i].text)}<br></span>
              </div>
              `);
              console.log(message_elem);
            self.chatElem.insertBefore(message_elem, self.chatElem.firstChild);
          }
       else {
          var message_elem = createDOM(
            `<div class = "message">
              <span class = "message-user"><b>${conversation.messages[i].username}</b><br></span>
              <span class = "message-text">${sanitize(conversation.messages[i].text)}<br></span>
            </div>
            `);
            console.log(message_elem);
            var temp = self.chatElem;
          self.chatElem.insertBefore(message_elem, self.chatElem.firstChild);
          console.log(self.chatElem == temp);
          console.log(self.chatElem);
        }
      }
      console.log(self.chatElem);
      var ha = self.chatElem.scrollHeight;
      console.log(ha);
      self.chatElem.scrollTop = ha - hb;
    }


  
    for (var i = 0; i < room.messages.length; i++) {
      if(room.messages[i].username == profile.username) {
        var message_elem = createDOM(
        `<div class = "message my-message">
          <span class = "message-user"><b>${room.messages[i].username}</b><br></span>
          <span class = "message-text">${sanitize(room.messages[i].text)}<br></span>
        </div>
        `);
        this.chatElem.appendChild(message_elem);
      } else {
        var message_elem = createDOM(
          `<div class = "message">
            <span class = "message-user"><b>${room.messages[i].username}</b><br></span>
            <span class = "message-text">${sanitize(room.messages[i].text)}<br></span>
          </div>
          `);
        this.chatElem.appendChild(message_elem);
      }
    }
    
    this.room.onNewMessage = function(message){
      if(message.username == profile.username) {
        
        var message_elem = createDOM(
          `<div class = "message my-message">
            <span class = "message-user"><b>${message.username}</b><br></span>
            <span class = "message-text">${sanitize(message.text)}<br></span>
          </div>`
        );
        self.chatElem.appendChild(message_elem);
      } else {
        var message_elem = createDOM(
          `<div class = "message">
            <span class = "message-user"><b>${message.username}</b><br></span>
            <span class = "message-text">${sanitize(message.text)}<br></span>
          </div>`
        );
        self.chatElem.appendChild(message_elem);
      }
    };
  }
}

class ProfileView {
  constructor() {
    this.elem = createDOM(profile_page);
  }
}

class Room {
  constructor(id, name, image, messages) {
    this.id = id;
    this.name = name;
    this.timestamp = Date.now();
    if(image == undefined) {
      this.image = "assets/everyone-icon.png";
    }
    else{
      this.image = image;
    }
    if(messages == undefined) {
      this.messages = [];
    }
    else{
      this.messages = messages;
    }
    this.getLastConversation = makeConversationLoader(this);
    this.canLoadConversation = true;
  }

  addMessage (username, text) {
    console.log("addMessage");
    console.log(text);
    if (text == "" || text.trim() == "") {
      return;
    }
    else {
      this.messages.push({username: username, text: text});
    }
    if (typeof(this.onNewMessage) === "function") {
      this.onNewMessage({username: username, text: text});
    }
  };
  
  addConversation(conversation) {
    var new_message = conversation.messages;
    var old_message = this.messages;
    this.messages = old_message.concat(new_message.reverse());

    if (typeof(this.onFetchConversation) === "function") {
      this.onFetchConversation(conversation);
    }

  }

  onFetchConversation (conversation) {
    console.log("fetch conversation");
  }
}

class Lobby {
  constructor() {
    this.rooms = {
      
    }
  }

  getRoom(roomId) {
    if(!(roomId in this.rooms)){
      return;
    } else {
      return this.rooms[roomId];
    }
  };

  addRoom (id, name, image, messages) {
    var room = new Room(id, name, image, messages);
    this.rooms[id]= room;
    if (typeof(this.onNewRoom) === "function") {
      this.onNewRoom(room);
    }
  };
  
}

