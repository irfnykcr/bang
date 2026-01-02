const supportedEngines = ["Google", "DuckDuckGo", "Startpage", "Brave", "Yandex", "Bing"]

const searchParamNames = [
	"q", // google, ddg, brave, yandex, bing
	"text", // yandex
	"query",
	"p", 
]

const bangs = [
	{
		trigger: "!imdb",
		url: "https://www.imdb.com/find?q=",
        name: "IMDb"
	},
	{
		trigger: "!wiki",
		url: "https://en.wikipedia.org/w/index.php?title=Special:Search&search=",
        name: "Wikipedia"
	},
	{
		trigger: "!yt",
		url: "https://www.youtube.com/results?search_query=",
		name: "YouTube"
	},
	{
		trigger: "!g",
		url: "https://www.google.com/search?q=",
		name: "Google"
	},
	{
		trigger: "!ddg",
		url: "https://duckduckgo.com/?q=",
		name: "DuckDuckGo"
	},
	{
		trigger: "!sp",
		url: "https://www.startpage.com/do/search?q=",
		name: "SearchPage"
	},
	{
		trigger: "!brave",
		url: "https://search.brave.com/search?q=",
		name: "Brave Search"
	},
	{
		trigger: "!yandex",
		url: "https://yandex.com/search/?text=",
		name: "Yandex"	
	},
	{
		trigger: "!bing",
		url: "https://www.bing.com/search?q=",
		name: "Bing"
	},
	{
		trigger: "!reddit",
		url: "https://www.reddit.com/search/?q=",
		name: "Reddit"
	},
	{
		trigger: "!twitter",
		url: "https://twitter.com/search?q=",
		name: "Twitter"
	},
	{
		trigger: "!translate",
		url: "https://translate.google.com/?sl=auto&tl=en&text=",
		name: "Google Translate (auto to English)"
	}
]