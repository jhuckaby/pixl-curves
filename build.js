// pixl-curves builder script
// This builds `curves.min.js` from the source file
// Usage: npm run build
// Copyright (c) 2025 Joseph Huckaby and PixlCore
// MIT License

const fs = require('fs');
const zlib = require('zlib');
const UglifyJS = require("uglify-js");
const package = require('./package.json');

process.chdir( __dirname );

var output_file = 'curves.min.js';

// first, load the source file
var code = fs.readFileSync('curves.js', 'utf8');

// finally, minify the js
var opts = {
	compress: true,
	mangle: true,
	output: {
		preamble: "// pixl-curves v" + package.version + " - (c) " + (new Date()).getFullYear() + " " + package.author + " - " + package.license + " License - " + package.homepage
	}
};
var result = UglifyJS.minify(code, opts);
if (result.error) throw result.error;
var output = result.code;

console.log( "\n" + output + "\n" );

// write to output file
fs.writeFileSync( output_file, output + "\n" );
console.log("Wrote file: " + output_file);

// emit some file stats
var min_size = fs.statSync(output_file).size;
var min_nice = Math.floor( min_size / 1024 ) + "K";
console.log( "Minified: " + min_nice + " (" + min_size + " bytes)" );

var gz_size = zlib.gzipSync( fs.readFileSync(output_file), { level: 9 } ).length;
var gz_nice = Math.floor( gz_size / 1024 ) + "K";
console.log( "Gzipped: " + gz_nice + " (" + gz_size + " bytes)" );
console.log( "" );
