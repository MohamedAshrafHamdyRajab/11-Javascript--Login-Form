var names = ['mohamed','ashraf' , 'hamdy' , 'conan' , 'idojawa'];
var email = ['mohamed.gmail.com' , 'ashraf.gmail.com' , 'hamdy.gmail.com' , 'conan.gmail.com' , 'idojawa.gmail.com'];
var name = document.getElementById('name');
var email = document.getElementById('email');
var button = document.getElementById('button');
var cButton = document.createElement('button');
button.onclick = function()
{
	var names = ['facebook','messenger' , 'youtube' , 'google' , 'googletranslate'];
	var emails = ['facebook.gmail.com','messenger.gmail.com','youtube.gmail.com','google.gmail.com' , 'googletranslate.gmail.com'];
	var locations = ['https://m.facebook.com/?_rdr','https://www.messenger.com/','https://www.youtube.com/?gl=EG' , 'https://www.google.com/search?q=google&oq=&aqs=chrome.2.35i39i362l6j35i19i39i362l2...8.615503691j0j15&sourceid=chrome&ie=UTF-8', 'https://www.google.com/search?q=google+translate&oq=google+tra&aqs=chrome.0.0i131i433j69i57j0j0i131i433j0i131i395i433j0i395l5.3562j1j15&sourceid=chrome&ie=UTF-8'];
	var email = document.getElementById('email');
	var name = document.getElementById('name');
	var counter = 0;
	for(var i=0 ; i<=5 ; i++)
	{
		if(counter == 5)
		{
			alert('your name or your email is incorrect');
		}
		else if(document.getElementById('name').value == names[i] && document.getElementById('email').value == emails[i])
		{
			document.location = locations[i];
			break;
		}
		else
		{
			counter++;
		}	
	}
	
}