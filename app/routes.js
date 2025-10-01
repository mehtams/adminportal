// app/routes.js
var restService = require('../config/restservice.js');
var http = require('http');
module.exports = function(app, passport) {

    // =====================================
    // HOME PAGE (with login links) ========
    // =====================================
   /* app.get('/', function(req, res) {
        res.render('index.ejs'); // load the index.ejs file
    });*/

    // =====================================
    // LOGIN ===============================
    // =====================================
    // show the login form
    app.get('/login', function(req, res) {

        // render the page and pass in any flash data if it exists
        res.render('login.ejs', { message: req.flash('loginMessage') }); 
    });

    // process the login form
    // app.post('/login', do all our passport stuff here);
    app.post('/login', passport.authenticate('local-login', {
        successRedirect : '/profile', // redirect to the secure profile section
        failureRedirect : '/login', // redirect back to the signup page if there is an error
        failureFlash : true // allow flash messages
    }));
	
	app.post('/deleteImage', function(req, res) {
		
		var reqBody = req.body;
		var imagePath = "http://"+restService.host+":"+restService.port+"/images/"+reqBody.imagePath;
		reqBody.imagePath = imagePath;
		var post_data = JSON.stringify(reqBody);
	//	console.log('Post request for delete user.'+ post_data);
		var post_options = {
			  host: restService.host,
			  port: restService.port,
			  path: '/deleteImage',
			  method: 'POST',
			  headers: {
				  'Content-Type': 'application/json',
				  'Content-Length': post_data.length
			  }
		  };
		  
		 var post_req = http.request(post_options, function(res1) {
			  res1.setEncoding('utf8');
			  res1.on('data', function (chunk) {
				   var resObj = JSON.parse(chunk);
				   res.json(resObj);
			  });
		  });

	  // post the data
		post_req.write(post_data);
		post_req.end();	
	});
	
	app.post('/adminSignUp', function(req, res) {
		var reqBody = req.body;
		var post_data = JSON.stringify(reqBody);
		console.log('data ' + post_data);

		var post_options = {
			  host: restService.host,
			  port: restService.port,
			  path: '/adminSignUp',
			  method: 'POST',
			  headers: {
				  'Content-Type': 'application/json',
				  'Content-Length': post_data.length
			  }
		  };
		  
		 var post_req = http.request(post_options, function(res1) {
			  res1.setEncoding('utf8');
			  res1.on('data', function (chunk) {
				   var resObj = JSON.parse(chunk);
				   res.json(resObj);
			  });
		  });

	  // post the data
		post_req.write(post_data);
		post_req.end();	
	});
	
	app.post('/getProfileInfo', function(req, res) {
		var reqBody = req.body;
		var post_data = JSON.stringify(reqBody);
		
		var post_options = {
			  host: restService.host,
			  port: restService.port,
			  path: '/getProfileInfo',
			  method: 'POST',
			  headers: {
				  'Content-Type': 'application/json',
				  'Content-Length': post_data.length
			  }
		  };
		  
		 var post_req = http.request(post_options, function(res1) {
			  res1.setEncoding('utf8');
			  res1.on('data', function (chunk) {
				   var resObj = JSON.parse(chunk);
				   res.json(resObj);
			  });
		  });

	  // post the data
		post_req.write(post_data);
		post_req.end();	
	});
	//getUserReports
	app.post('/getUserReports', function(req, res) {
		var reqBody = req.body;
		var post_data = JSON.stringify(reqBody);
		var post_options = {
			  host: restService.host,
			  port: restService.port,
			  path: '/getUserReports',
			  method: 'POST',
			  headers: {
				  'Content-Type': 'application/json',
				  'Content-Length': post_data.length
			  }
		  };
		  
		 var post_req = http.request(post_options, function(res1) {
			  res1.setEncoding('utf8');
			  var buf = '';
			  res1.on('data', function (chunk) {
					buf += chunk.toString(); 			  
			  });
				res1.on('end', function(d) {
					 var resObj = JSON.parse(buf);
				  res.json(resObj);
				});
			
		  });
		post_req.write(post_data);
		post_req.end();	
	});
	
	//getUserReportsWithImages
	app.post('/getUserReportsWithImages', function(req, res) {
		var reqBody = req.body;
		var post_data = JSON.stringify(reqBody);
		var post_options = {
			  host: restService.host,
			  port: restService.port,
			  path: '/getUserReportsWithImages',
			  method: 'POST',
			  headers: {
				  'Content-Type': 'application/json',
				  'Content-Length': post_data.length
			  }
		  };
		  
		 var post_req = http.request(post_options, function(res1) {
			  res1.setEncoding('utf8');
			  var buf = '';
			  res1.on('data', function (chunk) {
					buf += chunk.toString(); 			  
			  });
				res1.on('end', function(d) {
					 var resObj = JSON.parse(buf);
				  res.json(resObj);
				});
			
		  });
		post_req.write(post_data);
		post_req.end();	
	});
	
	
	app.post('/getUserReport', function(req, res) {
		var reqBody = req.body;
		var post_data = JSON.stringify(reqBody);
		
		var post_options = {
			  host: restService.host,
			  port: restService.port,
			  path: '/getUserReport',
			  method: 'POST',
			  headers: {
				  'Content-Type': 'application/json',
				  'Content-Length': post_data.length
			  }
		  };
		  
		 var post_req = http.request(post_options, function(res1) {
			  res1.setEncoding('utf8');
			  res1.on('data', function (chunk) {
				   var resObj = JSON.parse(chunk);
				   res.json(resObj);
			  });
		  });
		post_req.write(post_data);
		post_req.end();	
	});
	app.post('/getPaymentAmountInfo', function(req, res) {
		var reqBody = req.body;
		var post_data = JSON.stringify({});
		
		var post_options = {
			  host: restService.host,
			  port: restService.port,
			  path: '/getPaymentAmountInfo',
			  method: 'POST',
			  headers: {
				  'Content-Type': 'application/json',
				  'Content-Length': post_data.length
			  }
		  };
		  
		 var post_req = http.request(post_options, function(res1) {
			  res1.setEncoding('utf8');
			  res1.on('data', function (chunk) {
				   var resObj = JSON.parse(chunk);
				   res.json(resObj);
			  });
		  });

		post_req.write(post_data);
		post_req.end();	
	});
	
	app.post('/setPaymentAmountInfo', function(req, res) {
		var reqBody = req.body;
		var post_data = JSON.stringify(reqBody);
		
		var post_options = {
			  host: restService.host,
			  port: restService.port,
			  path: '/setPaymentAmountInfo',
			  method: 'POST',
			  headers: {
				  'Content-Type': 'application/json',
				  'Content-Length': post_data.length
			  }
		  };
		  
		 var post_req = http.request(post_options, function(res1) {
			  res1.setEncoding('utf8');
			  res1.on('data', function (chunk) {
				   var resObj = JSON.parse(chunk);
				   res.json(resObj);
			  });
		  });
		post_req.write(post_data);
		post_req.end();	
	});
	
    // =====================================
    // SIGNUP ==============================
    // =====================================
    // show the signup form
  /*  app.get('/signup', function(req, res) {

        // render the page and pass in any flash data if it exists
        res.render('signup.ejs', { message: req.flash('signupMessage') });
    });*/

    // process the signup form
  /*  app.post('/signup', passport.authenticate('local-signup', {
        successRedirect : '/profile', // redirect to the secure profile section
        failureRedirect : '/signup', // redirect back to the signup page if there is an error
        failureFlash : true // allow flash messages
    }));*/
    // app.post('/signup', do all our passport stuff here);

    // =====================================
    // PROFILE SECTION =====================
    // =====================================
    // we will want this protected so you have to be logged in to visit
    // we will use route middleware to verify this (the isLoggedIn function)
    app.get('/profile', isLoggedIn, function(req, res) {
        res.render('profile.ejs', {
            user : req.user // get the user out of session and pass to template
        });
    });

    // =====================================
    // LOGOUT ==============================
    // =====================================
    app.get('/logout', function(req, res) {
        req.logout();
        res.redirect('/login');
    });
	
	app.get('/', function(req, res) {
		if(!req.isAuthenticated())
			res.redirect('/login');
		else
			res.redirect('/profile');
    });
};

// route middleware to make sure a user is logged in
function isLoggedIn(req, res, next) {

    // if user is authenticated in the session, carry on 
    if (req.isAuthenticated())
        return next();

    // if they aren't redirect them to the home page
    res.redirect('/');
}

