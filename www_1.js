const http = require("http");
const dateET = require("./src/dateTimeET");
const wisdom = require("./src/wisdom");
const pageHead = '<!DOCTYPE html>\n<html lang="et">\n<head>\n\t<meta charset="utf-8">\n\t<title>Kristo Kukk</title>\n</head>\n<body>\n';
const pageBody = '\t<h1>Veebileht,</h1>\n\t<p>mis sisalda tõsiseltvöetavat <a href="https://taflheim.io/">sisu</a>!</p>\n\t<p>Uus lisatud paragraaf!</p>\n\t<hr>';
const pageFoot = '\n</body>\n</html>'

http.createServer(function(req, res) {
	res.writeHead(200, {"Content-type": "text/html"});
	res.write(pageHead);
	res.write(pageBody);
	res.write("\n\t<p>Täna on " + dateET.fullDate() + ", " + dateET.weekDay() + ", " + dateET.partOfDay() + ".</p>");
	//res.write("\n\t<p>" + wisdom.vanasona() + "</p>");
	res.write(pageFoot);
	return res.end();
}).listen(5106);