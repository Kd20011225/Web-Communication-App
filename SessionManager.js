global.crypto = require('crypto');
const e = require('express');

class SessionError extends Error {};

function SessionManager (){
	// default session length - you might want to
	// set this to something small during development
	const CookieMaxAgeMs = 600000;

	// keeping the session data inside a closure to keep them protected
	const sessions = {};

	// might be worth thinking about why we create these functions
	// as anonymous functions (per each instance) and not as prototype methods
	this.createSession = (response, username, maxAge = CookieMaxAgeMs) => {
		/* To be implemented */
        var token = crypto.randomBytes(64).toString('hex');

        var object = {
            "username": username,
            "timestamp": Date.now(),
        }

        sessions[token] = object;

        if (typeof(maxAge) === "undefined") {
            maxAge = 10000;
        }

        setTimeout(function() {
            delete sessions[token];
        }, maxAge, token);

        response.cookie('cpen322-session', token, {maxAge: maxAge});
	};

	this.deleteSession = (request) => {
		/* To be implemented */
		for (var user in sessions) {
			if (sessions[user].username === request.username) {
				delete sessions[user];
			}
		}
		delete request.username;
		delete request.session;
	};

	this.middleware = (request, response, next) => {
		/* To be implemented */
		console.log(request);
		if ((typeof(request.headers.cookie) == typeof(undefined))) {
			next(new SessionError("No cookie"));
		} else {
			var cookie = request.headers.cookie;
			
			var changed_cookie = cookie;
			var n = cookie.indexOf(";");
			if(n == -1){
				n = cookie.length;
			}
			var n_1 = changed_cookie.indexOf("cpen322-session=");
			var pos = n_1 + 16;
			var parsed_cookie = changed_cookie.substring(pos,n);

			if (typeof(sessions[parsed_cookie]) == typeof(undefined)) {
				next(new SessionError("No session"));
			} else {
				request.username = sessions[parsed_cookie].username;
				request.session = parsed_cookie;
				next();
			}
		}
	};

	// this function is used by the test script.
	// you can use it if you want.
	this.getUsername = (token) => ((token in sessions) ? sessions[token].username : null);
};

// SessionError class is available to other modules as "SessionManager.Error"
SessionManager.Error = SessionError;

module.exports = SessionManager;