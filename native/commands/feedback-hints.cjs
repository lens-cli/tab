'use strict'

function isEmptyList(data) {
	if (Array.isArray(data)) return data.length === 0
	if (!data || typeof data !== 'object') return false
	for (const key of ['tabs', 'windows', 'messages', 'entries', 'requests', 'results', 'items', 'cookies', 'frames', 'bookmarks', 'workspaces', 'namedTabs', 'devices', 'groups']) {
		if (Array.isArray(data[key])) return data[key].length === 0
	}
	return false
}

function successHint(tool, data, payload) {
	const p = payload || {}
	const empty = isEmptyList(data)

	switch (tool) {
		case 'open':
			return 'Next: lens-tab page.inspect (read the page) or lens-tab screenshot'
		case 'screenshot':
		case 'capture':
			return 'Next: read the saved image with the file reader, or continue with lens-tab page.inspect / lens-tab click <ref>'
		case 'page.inspect':
		case 'page.text':
		case 'page.state':
		case 'page.layout':
			return 'Next: lens-tab click <ref> (refs come from lens-tab page.inspect) or lens-tab screenshot'
		case 'click':
		case 'click.type':
		case 'click.typeSubmit':
		case 'type':
		case 'key':
		case 'hover':
		case 'drag':
		case 'paste':
		case 'upload':
		case 'upload.image':
		case 'dropdown.choose':
		case 'form.input':
		case 'form.fill':
			return 'Verify the result: lens-tab page.inspect (or lens-tab screenshot)'
		case 'form.find':
			return empty
				? 'No form fields matched. Try: lens-tab page.inspect (or lens-tab form.find with a broader label)'
				: 'Next: lens-tab form.value <ref> <value> (or lens-tab form.fill)'
		case 'form.value':
		case 'form.autocomplete':
		case 'form.smart':
			return 'Next: verify the field with lens-tab page.inspect (or lens-tab click the submit control)'
		case 'locate.role':
		case 'locate.text':
		case 'locate.label':
		case 'search':
			return empty
				? 'No matches. Try: lens-tab page.inspect (see available refs) or a broader lens-tab locate query'
				: 'Next: lens-tab click <ref> (or lens-tab type <ref> "<text>")'
		case 'scroll':
		case 'scroll.top':
		case 'scroll.bottom':
		case 'scroll.to':
		case 'scroll.info':
		case 'scroll.position':
		case 'run':
			return 'Next: lens-tab page.inspect (check state) or lens-tab screenshot'
		case 'console':
			return 'Next: lens-tab page.state (or lens-tab network for requests)'
		case 'network':
			return empty
				? 'No requests captured. Reload first (lens-tab tab.reload), then run: lens-tab network'
				: 'Next: lens-tab network.curl <id> (or lens-tab network.get <id>, lens-tab network.export)'
		case 'network.get':
		case 'network.body':
		case 'network.curl':
		case 'network.origins':
		case 'network.stats':
			return 'Next: lens-tab network (see all requests) or lens-tab network.export'
		case 'network.clear':
			return 'Next: lens-tab network (capture new requests)'
		case 'network.export':
		case 'network.path':
			return 'Next: read the exported file, or lens-tab network.stats'
		case 'tab.list':
			if (empty) return 'No tabs found. Open one: lens-tab open <url> (or lens-tab tab.new)'
			return 'Next: lens-tab tab.switch <id> (or lens-tab open <url>)'
		case 'tab.new':
			return 'Next: lens-tab page.inspect (or lens-tab open <url>)'
		case 'tab.switch':
			return 'Next: lens-tab page.inspect (or lens-tab screenshot)'
		case 'tab.close':
			return 'Next: lens-tab tab.list (choose another tab)'
		case 'tab.reload':
			return 'Next: lens-tab page.state (or lens-tab page.inspect)'
		case 'tab.name':
		case 'tab.unname':
		case 'tab.named':
			return 'Next: lens-tab tab.list (or lens-tab tab.name <name>)'
		case 'tab.group':
		case 'tab.ungroup':
		case 'tab.groups':
			return 'Next: lens-tab tab.list'
		case 'window.new':
			return 'Next: lens-tab open <url> (or lens-tab tab.list)'
		case 'window.list':
			if (empty) return 'No windows. Create one: lens-tab window.new'
			return 'Next: lens-tab window.focus <id> (or prefix commands with --window-id <id>)'
		case 'window.focus':
		case 'window.resize':
			return 'Next: lens-tab tab.list (or lens-tab window.list)'
		case 'window.close':
			return 'Next: lens-tab window.list'
		case 'cookie.list':
			return empty
				? 'No cookies for this page. Set one: lens-tab cookie.set <name> <value>'
				: 'Next: lens-tab cookie.get <name> (or lens-tab cookie.clear)'
		case 'cookie.get':
		case 'cookie.set':
		case 'cookie.clear':
			return 'Next: lens-tab cookie.list'
		case 'emulate.device':
		case 'emulate.viewport':
		case 'emulate.network':
		case 'emulate.cpu':
		case 'emulate.geo':
		case 'emulate.touch':
			return 'Next: lens-tab tab.reload (apply the emulation) or lens-tab screenshot'
		case 'perf.start':
			return 'Next: perform the flow, then lens-tab perf.stop and lens-tab perf.metrics'
		case 'perf.stop':
			return 'Next: lens-tab perf.metrics'
		case 'perf.metrics':
			return 'Next: lens-tab screenshot (visual proof) or lens-tab perf.start for another run'
		case 'wait':
		case 'wait.element':
		case 'wait.network':
		case 'wait.url':
		case 'wait.text':
		case 'wait.dom':
		case 'wait.load':
		case 'wait.ready':
			return 'Next: lens-tab page.inspect (or lens-tab screenshot)'
		case 'zoom':
		case 'back':
		case 'forward':
			return 'Next: lens-tab page.inspect (or lens-tab screenshot)'
		case 'bookmark.add':
		case 'bookmark.remove':
		case 'bookmark.list':
			return 'Next: lens-tab bookmark.list (or lens-tab open <url>)'
		case 'history.list':
		case 'history.search':
			return 'Next: lens-tab open <url> (or lens-tab history.search <query>)'
		case 'serve':
			return 'Next: lens-tab serve.status (or lens-tab open the served URL)'
		case 'serve.stop':
		case 'serve.status':
			return 'Next: lens-tab serve <dir> (to serve again)'
		case 'intercept':
		case 'intercept.list':
		case 'intercept.remove':
		case 'intercept.clear':
			return 'Next: lens-tab intercept.list (see active rules) or lens-tab network'
		case 'frame.list':
			return empty ? 'No frames found. Reload the page: lens-tab tab.reload' : 'Next: lens-tab frame.switch <id> (or lens-tab frame.main)'
		case 'frame.switch':
		case 'frame.main':
		case 'frame.js':
			return 'Next: lens-tab page.inspect (or lens-tab frame.list)'
		case 'workspace.create':
		case 'workspace.use':
		case 'workspace.list':
		case 'workspace.info':
		case 'workspace.queue':
		case 'workspace.close':
			return empty
				? 'No workspaces yet. Create one: lens-tab workspace.create <name>'
				: 'Next: lens-tab workspace.use <name> (or lens-tab workspace.list)'
		case 'dialog.dismissAll':
		case 'dialog.accept':
		case 'dialog.dismiss':
		case 'dialog.info':
			return 'Next: lens-tab page.inspect (or lens-tab page.state)'
		case 'test.health':
			return 'Next: lens-tab test.smoke <urls> (or lens-tab page.inspect)'
		case 'test.smoke':
			return data && data.summary && data.summary.fail > 0
				? 'Next: lens-tab console (inspect the failure) or read the saved screenshot'
				: 'Next: lens-tab screenshot or lens-tab test.health'
		case 'doctor':
			return 'Next: lens-tab page.inspect (or lens-tab screenshot if something looks off)'
		case 'canvas.detect':
			return 'Next: lens-tab canvas.text (extract the canvas text)'
		case 'canvas.text':
			return 'Next: lens-tab screenshot (visual proof)'
		case 'extension.reload':
			return 'Next: wait for the reload, then lens-tab page.state'
		case 'ai':
			return 'Next: lens-tab page.inspect (verify the result)'
		default:
			if (tool.startsWith('workspace.')) return 'Next: lens-tab tab.list (or lens-tab workspace.list)'
			return p.json
				? null
				: 'Next: lens-tab page.inspect (verify the result) or lens-tab help <command>'
	}
}

function errorHint(tool, message) {
	const text = String(message || '')
	if (/socket|extension|not connected|disconnected|no tab|no active tab|no page|chrome|headless|ECONNREFUSED|ENOENT/i.test(text)) {
		return 'Recovery: check a tab with lens-tab tab.list; open one with lens-tab open <url>, or for headless: lens-tab headless.start'
	}
	if (/element|ref|selector|not found|no matches/i.test(text)) {
		return 'Recovery: refs expire after navigation. Refresh them with lens-tab page.inspect, then retry'
	}
	if (/timeout|timed out/i.test(text)) {
		return 'Recovery: check with lens-tab page.state (or lens-tab wait.element <selector>), then retry with a longer timeout'
	}
	if (/usage|invalid|required|missing|unknown|unsupported/i.test(text)) {
		return 'Run: lens-tab help <command> (or lens-tab --help) for usage'
	}
	return 'Next: lens-tab page.state (check state) or lens-tab help <command>; retry if transient'
}

function writeHint(stderrRef, message) {
	if (message && stderrRef && typeof stderrRef.write === 'function') {
		stderrRef.write(`${message}\n`)
	}
}

module.exports = { successHint, errorHint, writeHint, isEmptyList }
