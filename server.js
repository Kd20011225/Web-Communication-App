const path = require('path');
const fs = require('fs');
const express = require('express');
const cpen322 = require('./cpen322-tester.js');
const ws = require('ws');
const Database = require('./Database.js');
const { ReturnDocument, ServerSession } = require('mongodb');
const { MongoClient, ObjectID, ObjectId } = require('mongodb');
const SessionManager = require('./SessionManager.js');


var messages = {};
var messageBlockSize = 10;
var db = new Database('mongodb://localhost:27017', 'cpen322-messenger');
var sessionManager = new SessionManager();

db.getRooms().then(
	(result) => {
		for (var i = 0; i < result.length; i++) {
			messages[result[i]._id] = [];
		}
	},
	(err) => {
		console.log(err);
	}
);

function logRequest(req, res, next){
	console.log(`${new Date()}  ${req.ip} : ${req.method} ${req.path}`);
	next();
}

function sanitize(string) {
	const map = {
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
	};
	const reg = /[&<>]/ig;
	console.log("abcd");
	console.log(string);
	return string.replace(reg, (match)=>(map[match]));
}

const host = 'localhost';
const port = 3000;
const clientApp = path.join(__dirname, 'client');
var broker = new ws.WebSocketServer({port: 8000});

broker.on('connection', function connection(ws, request) {
	if(!(request.headers.cookie)) {
		ws.close();
	}
	else {
		var cookie = request.headers.cookie;
			
		var changed_cookie = cookie;
		var n = cookie.indexOf(";");
		if(n == -1){
			n = cookie.length;
		}
		var n_1 = changed_cookie.indexOf("cpen322-session=");
		var pos = n_1 + 16;
		var parsed_cookie = changed_cookie.substring(pos,n);

		if(!sessionManager.getUsername(parsed_cookie)) {
			ws.close();
		}
		else {
			ws.on('message', function incoming(data) {
				var message = JSON.parse(data);
				console.log('received: %s', message);
				var combined = {
					"username": sessionManager.getUsername(parsed_cookie),
					"text": sanitize(message.text),
					"roomId": message.roomId
				}
				if(message.roomId in messages) {
					messages[message.roomId].push(combined);
				} else {
					messages[message.roomId] = [combined];	
				}
		
				broker.clients.forEach(function each(client) {
					if (client !== ws && ws.OPEN) {
						client.send(JSON.stringify(combined));
					}
				});
		
				if (messages[combined.roomId].length === messageBlockSize) {
					var new_conversation = {
						"room_id": combined.roomId,
						"timestamp": Date.now(),
						"messages": messages[combined.roomId]
					}
					db.addConversation(new_conversation).then(
						(result) => {
							messages[combined.roomId] = [];
						},
						(err) => {
							console.log(err);
						}
					).catch((err) => {
						console.log(err);
					}); 	
				}
			});
		}
	}	
});

// express app
let app = express();

app.use(express.json()) 						// to parse application/json
app.use(express.urlencoded({ extended: true })) // to parse application/x-www-form-urlencoded
app.use(logRequest);							// logging for debug

app.use("/app.js", sessionManager.middleware, express.static(clientApp + "/app.js"));
app.use("/index.html", sessionManager.middleware, express.static(clientApp + "/index.html"));
app.use("/index", sessionManager.middleware);

app.get('/chat', sessionManager.middleware, (req, res) => {
	var send = [];
	db.getRooms().then(
		(result) => {
			for (var i in result) {
				var room_object={
					"_id":result[i]._id,
					"name":result[i].name,
					"image":result[i].image,
					"messages":messages[result[i]._id]
				};
				send.push(room_object);
			}
			res.status(200).send(send);
		},
		(err) => {
			console.log(err);
		}
	);
});

app.post('/chat', sessionManager.middleware, (req, res) => {
	var data = req.body;
	console.log(data);
	if(data == undefined) {
		res.status(400).send("Name is required");
	} 
	else if(data.name == undefined) {
		res.status(400).send("Name is required");
	}
	else {
		var room = {
			name: data.name,
			image: data.image
		}

		db.addRoom(room).then(
			(result) => {
				messages[result._id] = [];
				res.status(200).send(result);
			},
			(err) => {
				console.log(err);
			}
		);
        
    }
});

			
app.get("/chat/:room_id",sessionManager.middleware, (req, res) => {
	db.getRoom(req.params.room_id).then(
		(result) => {
			res.status(200).send(result);
		}, 
		(err) => {
			res.status(404).send("Room not found");
		}
	);
});

app.post("/login", (req, res) => {
	var data = req.body;
	if(req == null) {
		res.status(400).send("request is null");
	} else if(data.username === undefined) {
		res.status(400).send("Username is required");
	} else {
		var username = data.username;
		var password = data.password;

		db.getUser(username).then(
			(result) => {
				if (result == null) {
					res.status(200).redirect("/login");
				}
				else {
					if(isCorrectPassword(password, result.password)) {
						console.log("password correct");
						sessionManager.createSession(res, username, 10000000);
						res.status(200).redirect("/");
					} else {
						res.status(200).redirect("/login");
					}
				}
			}
		).catch((err) => {
			res.status(404).send("User not found");
		}
		);
	}
})

app.get("/chat/:room_id/messages", sessionManager.middleware, (req, res) => {
	db.getLastConversation(req.params.room_id, req.query.before).then(
		(result) => {
			res.status(200).send(result);
		},
		(err) => {
			res.status(404).send("Error");
		})
});

app.get('/profile',sessionManager.middleware, (req, res) => {
    
    var username = {
        "username":req.username
    }

	res.status(200).send(JSON.stringify(username));
    
});

app.get('/logout',sessionManager.middleware,function (req, res) {
	if(typeof(req.username) == undefined){
		res.status(200).redirect('/login');
	}
	else{
		sessionManager.deleteSession(req);
		res.status(200).redirect('/login');
	}
});

isCorrectPassword = function(password, saltedhash) {
	var salt = saltedhash.substring(0, 20);
	var base64 = crypto.createHash('sha256').update(password + salt).digest('base64');

	if (base64 == saltedhash.substring(20,saltedhash.length)) {
		return true;
	} else {
		return false;
	}
}

// serve static files (client-side)
app.use(/^\/$/, sessionManager.middleware, express.static(clientApp, { extensions: ['html'] }));

app.use( (err, req, res, next) => {
	if(err instanceof SessionManager.Error) {
		if(req.headers.accept == 'application/json'){
			res.status(401).send(err);
		}
		else{
			// res.status(401).
			res.redirect('/login');	
		}
	}
	else {	
		res.status(500).send();
	}
	//next();
})

app.use('/', express.static(clientApp, { extensions: ['html'] }));
app.listen(port, () => {
	console.log(`${new Date()}  App Started. Listening on ${host}:${port}, serving ${clientApp}`);
});

cpen322.connect('http://52.43.220.29/cpen322/test-a5-server.js');
cpen322.export(__filename, { app, broker, messages, db, messageBlockSize, sessionManager, isCorrectPassword});