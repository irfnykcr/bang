
console.log("Bang! extension loaded")
if (typeof browser === "undefined") {
    var browser = chrome // chrome compatibility
}
function handleRequest(details) {
	try {
		const url = new URL(details.url)
		if (!["http:", "https:"].includes(url.protocol)) { // only http and https
			console.log(`[Bang!] Ignoring non-http(s) protocol: ${url.protocol}`)
			return {}
		}
		const hostname = url.hostname
		const isGoogle = hostname.includes('google.') && !hostname.includes('googleadservices')
		const isStartpage = hostname.includes('startpage.com')
		const isBing = hostname.includes('bing.com')
		const isDDG = hostname.includes('duckduckgo.com')
		const isBrave = hostname.includes('search.brave.com')
		const isYandex = hostname.includes('yandex.')

		if (!isGoogle && !isStartpage && !isBing && !isDDG && !isBrave && !isYandex) {
			return {}
		}

		let query = null

		if (isStartpage && details.method === "POST"
		&& details.requestBody && details.requestBody.formData) {
			for (const paramName of searchParamNames) {
				if (details.requestBody.formData[paramName]) {
					query = details.requestBody.formData[paramName][0]
					break
				}
			}
		} else {
			const params = new URLSearchParams(url.search)
			for (const paramName of searchParamNames) {
				if (params.has(paramName)) {
					query = params.get(paramName)
					break
				}
			}
		}

		if (!query) return {}
		
		for (const bang of bangs) { // check each bang
			if (query.toLowerCase().includes(bang.trigger)) {
				const triggerRegex = new RegExp(bang.trigger, 'ig') // not case-sensitive
				const newQuery = query.replace(triggerRegex, '').replace(/\s\s+/g, ' ').trim() // extra spaces removed
				
				const redirectUrl = `${bang.url}${encodeURIComponent(newQuery)}`
				
				console.log(`[Bang!] Redirecting to: "${redirectUrl}"`)
				return { redirectUrl: redirectUrl }
			}
		}

	} catch (e) {
		console.error(e)
	}
	
	return {}
}

browser.webRequest.onBeforeRequest.addListener(
	handleRequest,
	{urls: ["<all_urls>"]},
	["blocking", "requestBody"]
)