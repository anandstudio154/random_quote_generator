const quotes = [
    {
        quote: "Stay hungry, stay foolish.",
        author: "Steve Jobs"
    },
    {
        quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        quote: "The best way to predict the future is to invent it.",
        author: "Alan Kay"
    },
    {
        quote: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        quote: "Code is like humor. When you have to explain it, it's bad.",
        author: "Cory House"
    },
    {
        quote: "Pray Anand, be Human",
        author: "Anand Kumar"
    }
];
const Btn = document.getElementById("btn");
const Quote = document.getElementById("quote");
const Author = document.getElementById("author");
function generateQuote(){
    const randomIndex = Math.floor(Math.random()*quotes.length);
    const randomQuote = quotes[randomIndex];
    Quote.textContent = randomQuote.quote;
    Author.textContent = randomQuote.author;
}
generateQuote();
Btn.addEventListener("click", generateQuote);