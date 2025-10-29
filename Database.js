const { MongoClient, ObjectID, ObjectId } = require('mongodb'); // require the mongodb driver

/**
 * Uses mongodb v4.2+ - [API Documentation](http://mongodb.github.io/node-mongodb-native/4.2/)
 * Database wraps a mongoDB connection to provide a higher-level abstraction layer
 * for manipulating the objects in our cpen322 app.
 */
function Database(mongoUrl, dbName){
	if (!(this instanceof Database)) return new Database(mongoUrl, dbName);
	this.connected = new Promise((resolve, reject) => {
		MongoClient.connect(
			mongoUrl,
			{
				useNewUrlParser: true
			},
			(err, client) => {
				if (err) reject(err);
				else {
					console.log('[MongoClient] Connected to ' + mongoUrl + '/' + dbName);
					resolve(client.db(dbName));
				}
			}
		)
	});
	this.status = () => this.connected.then(
		db => ({ error: null, url: mongoUrl, db: dbName }),
		err => ({ error: err })
	);
}

Database.prototype.getRooms = function(){
	return this.connected.then(db =>
		new Promise((resolve, reject) => {
			/* TODO: read the chatrooms from `db`
			 * and resolve an array of chatrooms */
			db.collection('chatrooms').find({}).toArray().then((docs) => {
				resolve(docs);
			}).catch(err => {
				reject(err);
			});
		})
	)
}



Database.prototype.getRoom = function(room_id){
	return this.connected.then(db =>
		new Promise((resolve, reject) => {
			/* TODO: read the chatroom from `db`
			 * and resolve the result */
			if(ObjectId.isValid(room_id)) {
				db.collection('chatrooms').find({_id: ObjectId(room_id)}).toArray().then((docs) => {
					if(docs.length === 0 || docs === undefined) {
						db.collection('chatrooms').find({_id: room_id}).toArray().then((docs) => {
							if(docs.length == 0 || docs == null) {
								reject(null);
							} else {
								resolve(docs[0]);
							}
						}).catch(err => {
							reject(null);
						});
					} else {
						resolve(docs[0]);
					}
				}).catch((err) => {
					reject(null);
				});
			} else {
				db.collection('chatrooms').find({_id: room_id}).toArray().then((docs) => {
					if(docs.length == 0 || docs == null) {
						reject(null);
					} else {
						resolve(docs[0]);
					}
				}).catch((err) => {
					reject(null);
				});
			}
				
		})
	)
}


Database.prototype.addRoom = function(room){
	console.log('addRoom');
	return this.connected.then(db => 
		new Promise((resolve, reject) => {
			/* TODO: insert a room in the "chatrooms" collection in `db`
			 * and resolve the newly added room */
			if(room._id){
				room._id = room._id
			}
			else{
				room._id = ObjectId()
			}

			if (!room.name) {
				reject(new Error("no name field in room"));
			} else {
				
				db.collection("chatrooms").insertOne(room, function(err) {
					if (err) {
						reject(err);
					} 
					resolve(room);
					
				});
				
			}
			
		})
	)
}

Database.prototype.getLastConversation = function(room_id, before){
	return this.connected.then(db =>
		new Promise((resolve, reject) => {
			/* TODO: read a conversation from `db` based on the given arguments
			 * and resolve if found */
			if (!before) {
				before = Date.now();
			}


			db.collection('conversations').find({room_id: room_id}).toArray().then(
				(docs) => {
					if(docs.length == 0 || docs == null) {
						resolve(null);
					} else {

						var latestConv = docs[0];
						for (var i = 1; i < docs.length; i++) {
							var room = docs[i];
							if (room.timestamp < before) {
								if(!latestConv || (latestConv && latestConv.timestamp < room.timestamp)) {
									latestConv = room;
								}
							}
						}

						resolve(latestConv);
					}
				}, (err) => {
					reject(err);
				}).catch (
					(err) => {
						resolve(null);
				})

			})
		)
	}


Database.prototype.addConversation = function(conversation){
	return this.connected.then(db =>
		new Promise((resolve, reject) => {
			/* TODO: insert a conversation in the "conversations" collection in `db`
			 * and resolve the newly added conversation */
			if (!conversation.room_id) {
				reject("error");
			} 
			else if (!conversation.timestamp) {
				reject("error");
			}
			else if (!conversation.messages) {
				reject("error");
			} 
			else {
				
				db.collection('conversations').insertOne(conversation, function(err,res) {
					if(err) {
						reject(err);
					} else {
						resolve(conversation);
					}
				});
				

			}
		})
	)
}

Database.prototype.getUser = function(username) {
	return this.connected.then(db =>
		new Promise((resolve, reject) => {
			db.collection('users').find({username: username}).toArray().then((docs) => {
				if(docs.length == 0 || docs == null) {
					resolve(null);
				} else {
					resolve(docs[0]);
				}
			}
			).catch((err) => {
				resolve(null);
			})	
		})
	)
}


module.exports = Database;