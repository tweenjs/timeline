// The editor is plain files: there is nothing to rebuild, and a page that reloads
// itself when a file changes would break the tests and the screenshot script, which
// write files while the browser is open.
module.exports = {
	open: false,
	watch: false,
	highlight: false,
}
