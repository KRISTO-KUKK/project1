const http = require("http");
const fs = require("fs");
const dateET = require("./src/dateTimeET");
const textRef = "txt/vanasonad.txt";
const pageHead = '<!DOCTYPE html>\n<html lang="et">\n<head>\n\t<meta charset="utf-8">\n\t<title>Kristo Kukk</title>\n</head>\n<body>\n';
const pageBody = '\t<h1>Veebileht,</h1>\n\t<p>mis sisalda tõsiseltvöetavat <a href="https://taflheim.io/">sisu</a>!</p>\n\t<p>Uus lisatud paragraaf!</p>\n\t<hr>';
const pageFoot = '\n</body>\n</html>'

http.createServer(function(req, res) {
	res.writeHead(200, {"Content-type": "text/html"});
	fs.readFile(textRef, "utf8", (err, data)=>{
		if(err){
			res.write(pageHead);
			res.write(pageBody);
			res.write("Ei suutnud vanasõna lugeda");
			res.write("\n\t<p>Täna on " + dateET.fullDate() + ", " + dateET.weekDay() + ", " + dateET.partOfDay() + ".</p>");
			res.write(pageFoot);
			return res.end();
		} else {
			let folkWisdom = data.split(";");
			let folkWisdomOutput = "\n\t<ol>";
			for (let i = 0; i < folkWisdom.length; i ++){
				folkWisdomOutput += "\n\t\t<li>" + folkWisdom[i] + "</li>";
			}
			folkWisdomOutput += "\n\t</ol>";
			res.write(pageHead);
			res.write(pageBody);
			res.write("\n\t<p>Täna on " + dateET.fullDate() + ", " + dateET.weekDay() + ", " + dateET.partOfDay() + ".</p>")
			res.write(folkWisdomOutput);
			res.write(pageFoot);
			return res.end();
		}
	});
}).listen(5106);