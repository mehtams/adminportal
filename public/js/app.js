angular.module('getmynumber', [])
.config(['$routeProvider', function($routeProvider) {
    $routeProvider.
      when('/userImages', { templateUrl: 'partials/userImages.html', controller: 
UserImagesCtrl }).
      when('/pricing', { templateUrl: 'partials/pricing.html', controller: 
PricingCtrl }).
when('/deleteImage/:pathIndex/:emailId', { templateUrl: 'partials/userImages.html', controller: 
DeleteImageCtrl }).
      when('/reports', { templateUrl: 'partials/reports.html', controller: 
ReportsCtrl }).
when('/createUser', { templateUrl: 'partials/createUser.html', controller: 
CreateUserCtrl }).
otherwise({ redirectTo: '/pricing' });
  }]);
  
angular.module('getmynumber').directive('ngEnter', function() {
	return function(scope, element, attrs) {
		element.bind("keydown keypress", function(event) {
			if(event.which === 13) {
				scope.$apply(function(){
					scope.$eval(attrs.ngEnter, {'event': event});
				});

				event.preventDefault();
			}
		});
	};
});