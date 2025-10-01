 function CreateUserCtrl($scope, $http) {
	$scope.clear = function(){
		$scope.username = "";
		$scope.password = "";
		$scope.successMsg="";
	 }
	$scope.clearMsg = function(){
		$scope.successMsg="";
	}
	$scope.createUser = function(){
		if( $scope.username == undefined || $scope.username == ''  || $scope.password == undefined ||  $scope.password == '')
		{
			$scope.successMsg="Please fill all details.";
			return;
		}
		
		var request = $http({
				method: "post",
				url: "/adminSignUp",
				data: {username : $scope.username,password : $scope.password}
			});
		request.success(
			function( data ) {
			//alert(data.status);
				if(data.error != undefined){
					//alert(data.error.desc);
					$scope.username = "";
					$scope.password = "";
				}
				if(data.status == 'success'){
					$scope.successMsg="User created successfully.";
					$scope.username='';
					$scope.password='';
				}else{
					$scope.successMsg=data.error.desc;
				}
			}
		);
	 }
	 //adminSignUp
 }
 function DeleteImageCtrl($scope, $http, $routeParams) {
	var pathIndex = $routeParams.pathIndex;
	var emailId = $routeParams.emailId;
	var request = $http({
				method: "post",
				url: "/deleteImage",
				data: {emailId : emailId,imagePath : pathIndex}
			});
			request.success(
				function( data ) {
				
				alert("Image Deleted.");
				var request = $http({
					method: "post",
					url: "/getProfileInfo",
					data: {userInfo : {emailId : emailId}}
				});
				request.success(
					function( data ) {
						var imagesTemp = data.images;
						var imageArr = [];
						for(var i =0; i< imagesTemp.length; i++){
							var imagePath = imagesTemp[i];
							var strs = imagePath.split("images/");
							var imageIndex = {imagepath : imagesTemp[i] ,imageIndex : strs[1]};
							imageArr.push(imageIndex);
						}
						data.images = imageArr;
						$scope.userProfileInfo = data;
						$scope.emailId = emailId;
					}
				);
				}
			);		
			//from below
			
			$scope.searchUser = function(){
		 var request = $http({
				method: "post",
				url: "/getProfileInfo",
				data: {userInfo : {emailId : $scope.emailId}}
			});
			request.success(
				function( data ) {
				
					if(data.error != undefined){
						alert(data.error.desc);
						$scope.userProfileInfo = "";
					}else{
						var imagesTemp = data.images;
						var imageArr = [];
						for(var i =0; i< imagesTemp.length; i++){
							var imagePath = imagesTemp[i];
							var strs = imagePath.split("images/");
							var imageIndex = {imagepath : imagesTemp[i] ,imageIndex : strs[1]};
							imageArr.push(imageIndex);
						}
						data.images = imageArr;
						$scope.userProfileInfo = data;
					}
				}
			);
			
			$scope.clear = function(){
				$scope.emailId = "";
			 }
			 $scope.deleteUser = function(indexId){
				var request = $http({
						method: "post",
						url: "/deleteImage",
						data: {emailId : $scope.emailId,imagePath : path}
					});
					request.success(
						function( data ) {
							$scope.userProfileInfo.images = data.images;
						}
					); 
			 }  
	}
 }

 function UserImagesCtrl($scope, $http) { 
	   $scope.searchUser = function(){
		 var request = $http({
				method: "post",
				url: "/getProfileInfo",
				data: {userInfo : {emailId : $scope.emailId}}
			});
			request.success(
				function( data ) {
					if(data.error != undefined){
						alert(data.error.desc);
						$scope.userProfileInfo = "";
					}else{
						var imagesTemp = data.images;
						var imageArr = [];
						for(var i =0; i< imagesTemp.length; i++){
							var imagePath = imagesTemp[i];
							var strs = imagePath.split("images/");
							var imageIndex = {imagepath : imagesTemp[i] ,imageIndex : strs[1]};
							imageArr.push(imageIndex);
						}
						data.images = imageArr;
						$scope.userProfileInfo = data;
					}
				}
			);
	}
	 $scope.clear = function(){
		$scope.emailId = "";
	 }
	 $scope.deleteUser = function(indexId){
		var request = $http({
				method: "post",
				url: "/deleteImage",
				data: {emailId : $scope.emailId,imagePath : path}
			});
			request.success(
				function( data ) {
					$scope.userProfileInfo.images = data.images;
				}
			); 
	 } 
	 
	 
	 //Changes for new page

	  $scope.deleteUserImage = function(eId, path){
		//alert(eId + path);
		var request = $http({
				method: "post",
				url: "/deleteImage",
				data: {emailId :eId, imagePath : path}
			});
			request.success(
				function( data ) {
					alert("User Deleted Successfully.");
					//$scope.userProfileInfo.images = data.images;
					var imagesTemp = data.images;
						var imageArr = [];
						for(var i =0; i< imagesTemp.length; i++){
							var imagePath = imagesTemp[i];
							var strs = imagePath.split("images/");
							var imageIndex = {imagepath : imagesTemp[i] ,imageIndex : strs[1]};
							imageArr.push(imageIndex);
						}
						data.images = imageArr;
						data.emailId = eId;
						$scope.userProfileInfo = data;
				}
			); 
	 }
	 
	  $scope.searchUserImages = function(userEmailId){

		 var request = $http({
				method: "post",
				url: "/getProfileInfo",
				data: {userInfo : {emailId : userEmailId}}
			});
			request.success(
				function( data ) {
					if(data.error != undefined){
						alert(data.error.desc);
						$scope.userProfileInfo = "";
					}else{
						var imagesTemp = data.images;
						var imageArr = [];
						for(var i =0; i< imagesTemp.length; i++){
							var imagePath = imagesTemp[i];
							var strs = imagePath.split("images/");
							var imageIndex = {imagepath : imagesTemp[i] ,imageIndex : strs[1]};
							imageArr.push(imageIndex);
						}
						data.images = imageArr;
						data.emailId = userEmailId;
						$scope.userProfileInfo = data;
					}
				}
			);
	}
	
	 var getUserDetail = function(){
			var uDetailReq = $http({
				method: "post",
				url: "/getProfileInfo",
				data: {
					userInfo : {emailId : $scope.emailId}
				}
			});
			uDetailReq.success(
				function( data ) {
					if(data.error != undefined){
						alert(data.error.desc);
						
					}
					$scope.userDetail = data;
				}
			);
	   }
	   var getUserRequests = function (){
			var urequest = $http({
				method: "post",
				url: "/getUserReport",
				data: {
					emailId : $scope.emailId
				}
			});
			urequest.success(
				function( data ) {
					$scope.userRequests = data;
				}
			);
	   }
	   var getUserReports = function (){
			var urequest = $http({
				method: "post",
				url: "/getUserReports",
				data: {}
			});
			urequest.success(
				function( data ) {
					$scope.users = data;
				}
			);
	   }
	   //getUserReports
	   $scope.search = function() {
			//getUserRequests();
			//getUserDetail();
			getUserReports();
		};
		function isMatch(f, l){
			if(f.toUpperCase().indexOf(l.toUpperCase()) !== -1)
				return true;
			else
				return false;
		}
		
		function isExactMatch(f, l){
			if(l == ''){
				return true;
			}
			if(f.toUpperCase() == l.toUpperCase())
				return true;
			else
				return false;
		}
		
		$scope.gtmFilter = function(user) {
			if($scope.semailId == undefined){
				$scope.semailId = '';
			}
			if($scope.sfirstName == undefined){
				$scope.sfirstName = '';
			}
			var fName = user.userInfo.firstName;
			if(fName == undefined){
				fName = '';
			}
			if($scope.slastName == undefined){
				$scope.slastName = '';
			}
			var lName = user.userInfo.lastName;
			if(lName == undefined){
				lName = '';
			}
			//city
			if($scope.scity == undefined){
				$scope.scity = '';
			}
			var city = user.userInfo.city;
			if(city == undefined){
				city = '';
			}
			
			//country
			if($scope.scountry == undefined){
				$scope.scountry = '';
			}
			var country = user.userInfo.country;
			if(country == undefined){
				country = '';
			}
			
			//Age group 
			if($scope.sageGroup == undefined){
				$scope.sageGroup = '';
			}
			var ageGrp = user.userInfo.ageGroup;
			if(ageGrp == undefined){
				ageGrp = '';
			}
			
			//Gender 
			if($scope.sgender == undefined){
				$scope.sgender = '';
			}
			var gender = user.userInfo.gender;
			if(gender == undefined){
				gender = '';
			}
			
			if(isMatch(user.userInfo.emailId,$scope.semailId) && isMatch(fName,$scope.sfirstName)
			&& isMatch(lName,$scope.slastName) && isMatch(city,$scope.scity) 
			&& isMatch(country,$scope.scountry) && isMatch(ageGrp,$scope.sageGroup) && isExactMatch(gender,$scope.sgender) ){
				return true;
			}else{
				return false;
			}
		};
		
	 getUserReports();
	 //Changes for new page ENDS here
	 
	 
}

 function PricingCtrl($scope, $http) {
	 var temp;
	 var init = function(){
		 var request = $http({
				method: "post",
				url: "/getPaymentAmountInfo",
				data: {}
			});
			request.success(
				function( data ) {
					temp = data;
					$scope.data = data;
				}
			);
	}
		$scope.save = function() {
			var request1 = $http({
				method: "post",
				url: "/setPaymentAmountInfo",
				data: {
					payment : {amount : $scope.data.payment.amount, sharedAmount : $scope.data.payment.sharedAmount  }
				}
			});
			request1.success(
				function( data ) {
					//temp = data;
					$scope.data = data;
					init();
				}
			);
		};
		$scope.cancel = function() {
			init();
		}
		init();
}


 function ReportsCtrl($scope, $http) {
	   var getUserDetail = function(){
			var uDetailReq = $http({
				method: "post",
				url: "/getProfileInfo",
				data: {
					userInfo : {emailId : $scope.emailId}
				}
			});
			uDetailReq.success(
				function( data ) {
					if(data.error != undefined){
						alert(data.error.desc);
						
					}
					$scope.userDetail = data;
				}
			);
	   }
	   var getUserRequests = function (){
			var urequest = $http({
				method: "post",
				url: "/getUserReport",
				data: {
					emailId : $scope.emailId
				}
			});
			urequest.success(
				function( data ) {
					$scope.userRequests = data;
				}
			);
	   }
	   var getUserReports = function (){
			var urequest = $http({
				method: "post",
				url: "/getUserReports",
				data: {}
			});
			urequest.success(
				function( data ) {
					$scope.users = data;
				}
			);
	   }
	   //getUserReports
	   $scope.search = function() {
			//getUserRequests();
			//getUserDetail();
			getUserReports();
		};
		function isMatch(f, l){
			if(f.toUpperCase().indexOf(l.toUpperCase()) !== -1)
				return true;
			else
				return false;
		}
		function isExactMatch(f, l){
		if(l == ''){
				return true;
			}
			if(f.toUpperCase() == l.toUpperCase())
				return true;
			else
				return false;
		}
		$scope.gtmFilter = function(user) {
			if($scope.semailId == undefined){
				$scope.semailId = '';
			}
			if($scope.sfirstName == undefined){
				$scope.sfirstName = '';
			}
			var fName = user.userInfo.firstName;
			if(fName == undefined){
				fName = '';
			}
			if($scope.slastName == undefined){
				$scope.slastName = '';
			}
			var lName = user.userInfo.lastName;
			if(lName == undefined){
				lName = '';
			}
			//city
			if($scope.scity == undefined){
				$scope.scity = '';
			}
			var city = user.userInfo.city;
			if(city == undefined){
				city = '';
			}
			
			//country
			if($scope.scountry == undefined){
				$scope.scountry = '';
			}
			var country = user.userInfo.country;
			if(country == undefined){
				country = '';
			}
			
			//Age group 
			if($scope.sageGroup == undefined){
				$scope.sageGroup = '';
			}
			var ageGrp = user.userInfo.ageGroup;
			if(ageGrp == undefined){
				ageGrp = '';
			}
			
			//Gender 
			if($scope.sgender == undefined){
				$scope.sgender = '';
			}
			var gender = user.userInfo.gender;
			if(gender == undefined){
				gender = '';
			}
			
			if(isMatch(user.userInfo.emailId,$scope.semailId) && isMatch(fName,$scope.sfirstName)
			&& isMatch(lName,$scope.slastName) && isMatch(city,$scope.scity) 
			&& isMatch(country,$scope.scountry) && isMatch(ageGrp,$scope.sageGroup) && isExactMatch(gender,$scope.sgender) ){
				return true;
			}else{
				return false;
			}
		};
		
		getUserReports();
}
