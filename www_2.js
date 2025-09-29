const http = require("http");
const fs = require("fs");
//laeme mooduli päringu parsimiseks
const url = require("url");
//failitee haldamiseks mooduli
const path = require("path");
const dateET = require("./src/dateTimeET");
const textRef = "txt/vanasonad.txt";
const pageHead = '<!DOCTYPE html>\n<html lang="et">\n<head>\n\t<meta charset="utf-8">\n\t<title>Kristo Kukk</title>\n</head>\n<body>\n';
const pageBanner = '<img src="test.jpg" alt="Kursuse bänner">';
const hobiPilt = '<img src="hobi.jpg" alt="Hobi pilt">';
const pageBody = '\t<h1>Veebileht,</h1>\n\t<p>mis sisaldab tõsiseltvöetavat <a href="https://taflheim.io/">sisu</a>!</p>\n\t<p>Uus lisatud paragraaf!</p>\n\t<hr>';
const pageLink = '\n\t<p>Vaata <a href="/vanasonad">vanasõnasid<a> või <a href="/hobid">hobisid<a>!<p>';
const pageFoot = '\n</body>\n</html>'

http.createServer(function(req, res) {
	//parsin URL-i
	console.log("Päring: " + req.url)
	let currentUrl = url.parse(req.url, true);
	console.log("Parsituna: " + currentUrl.pathname);
	
	if(currentUrl.pathname === "/"){
		res.write(pageHead);
		res.write(pageBanner);
		res.write(pageBody);
		res.write(pageLink);
		res.write("\n\t<p>Täna on " + dateET.fullDate() + ", " + dateET.weekDay() + ", " + dateET.partOfDay() + ".</p>");
		res.write(pageFoot);
		return res.end();
	}
	
	else if(currentUrl.pathname === "/vanasonad"){
		res.writeHead(200, {"Content-type": "text/html"});
		fs.readFile(textRef, "utf8", (err, data)=>{
		if(err){
			res.write(pageHead);
			res.write(pageBanner);
			res.write(pageBody);
			res.write("<p>Ei suutnud vanasõna lugeda<p>");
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
			res.write(pageBanner);
			res.write(pageBody);
			res.write("\n\t<p>Täna on " + dateET.fullDate() + ", " + dateET.weekDay() + ", " + dateET.partOfDay() + ".</p>")
			res.write(folkWisdomOutput);
			res.write(pageFoot);
			return res.end();
		}
	});
	}
	
	else if(currentUrl.pathname === "/hobid"){
		res.writeHead(200, {"Content-type": "text/html"});
		fs.readFile(textRef, "utf8", (err, data)=>{
		if(err){
			res.write(pageHead);
			res.write(pageBanner);
			res.write(pageBody);
			res.write("<p>Tekkis viga<p>");
			res.write("\n\t<p>Täna on " + dateET.fullDate() + ", " + dateET.weekDay() + ", " + dateET.partOfDay() + ".</p>");
			res.write(pageFoot);
			return res.end();
		} else {
			res.write(pageHead);
			res.write(pageBanner);
			res.write(pageBody);
			res.write("\n\t<p>Täna on " + dateET.fullDate() + ", " + dateET.weekDay() + ", " + dateET.partOfDay() + ".</p>");
			res.write('<p>Minu lemmikud hobid on <a href="https://swimming.ee/">ujumine</a> ja <a href="https://www.golf.ee/">golf</a>.</p>')
			res.write(hobiPilt);
			res.write(pageFoot);
			return res.end();
		}
	});
	}
	
	else if(currentUrl.pathname === "/test.jpg"){
		//liidame muidu kättesaamatu piltide kausta meie veebi failiteega
		let bannerPath = path.join(__dirname, "images");
		fs.readFile(bannerPath + currentUrl.pathname, (err, data)=>{
			if(err){
				throw(err);
			} else {
				res.writeHead(200, {"Content-type": "image/jpeg"});
				res.end(data);
			}
		});
	}
	
	//Hobi pilt kättesaadavaks
	else if(currentUrl.pathname === "/hobi.jpg"){
		let bannerPath = path.join(__dirname, "images");
		fs.readFile(bannerPath + currentUrl.pathname, (err, data)=>{
			if(err){
				throw(err);
			} else {
				res.writeHead(200, {"Content-type": "image/jpeg"});
				res.end(data);
			}
		});
	}
	
	else {
		res.end("Viga 404, ei leia seda lehte")
	}
		
}).listen(5106);