var quotes = [
{text: ` "Be yourself; everyone else is already taken."` , author: ' -- Oscar Wilde'} ,
{text: ` "So many books, so little time."` , author: '-- Frank Zappa'} ,
{text: ` "A room without books is like a body without a soul."` , author: '-- Marcus Tullius Cicero'} ,
{text: ` "Be the change that you wish to see in the world."` , author: '-- Mahatma Gandhi'} ,
{text: ` "You only live once, but if you do it right, once is enough."` , author: '-- Mae West'} 
]

function getQuote () {
var randomQuote = Math.floor(Math.random() * quotes.length);
var quote = quotes[randomQuote];
document.getElementById('text').innerHTML = quote.text
document.getElementById('author').innerHTML = quote.author

}




